const fs = require('fs');
const path = require('path');

const albumsDir = path.join(__dirname, '..', 'public', 'images', 'albums');
const outputFile = path.join(__dirname, '..', 'src', 'assets', 'gallery-data.json');

// Supported image extensions
const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];

function isImage(filename) {
  const ext = path.extname(filename).toLowerCase();
  return imageExtensions.includes(ext);
}

function generateGalleryData() {
  const albums = [];

  // Check if albums directory exists
  if (!fs.existsSync(albumsDir)) {
    console.log('Albums directory not found:', albumsDir);
    fs.writeFileSync(outputFile, JSON.stringify({ albums: [] }, null, 2));
    return;
  }

  // Get all subdirectories (albums)
  const albumFolders = fs.readdirSync(albumsDir, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name);

  albumFolders.forEach((folderName, index) => {
    const albumPath = path.join(albumsDir, folderName);

    // Get all image files in the album
    const files = fs.readdirSync(albumPath)
      .filter(file => isImage(file))
      .sort();

    if (files.length === 0) {
      console.log(`Skipping empty album: ${folderName}`);
      return;
    }

    // URL encode the folder name for paths
    const encodedFolder = encodeURIComponent(folderName);

    const photos = files.map((file, photoIndex) => ({
      id: String(photoIndex + 1),
      name: path.basename(file, path.extname(file)).replace(/[-_]/g, ' '),
      url: `/images/albums/${encodedFolder}/${encodeURIComponent(file)}`
    }));

    albums.push({
      id: String(index + 1),
      name: folderName,
      cover: photos[0].url,
      photos: photos
    });

    console.log(`Added album: ${folderName} (${photos.length} photos)`);
  });

  // Write the gallery data
  const galleryData = { albums };
  fs.writeFileSync(outputFile, JSON.stringify(galleryData, null, 2));
  console.log(`\nGenerated gallery-data.json with ${albums.length} albums`);
}

generateGalleryData();
