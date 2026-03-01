const express = require("express");
const router = express.Router();
const albumController = require("../controllers/albumController");
const multer = require("multer");

const storage = multer.diskStorage({
  destination: "./uploads",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

router.get("/", albumController.getAlbums);
router.post("/", upload.single("coverImage"), albumController.addAlbum);
router.put("/:id", upload.single("coverImage"), albumController.updateAlbum);
router.delete("/:id", albumController.deleteAlbum);

module.exports = router;