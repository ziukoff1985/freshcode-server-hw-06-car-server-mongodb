const fs = require('fs').promises;
const path = require('path');
// --------------------------------
const { staticPath } = require('../config/staticConfig');
// --------------------------------

/**
 * Remove file from public/images/logos
 * @param {string} filename - File name for delete
 */
async function deleteLogoFile(filename) {
    if (!filename) return;

    // Absolute path to file
    const absolutePath = path.resolve(staticPath, 'images', 'logos', filename);

    try {
        // Check if file exists
        await fs.access(absolutePath);
        // Delete file
        await fs.unlink(absolutePath);
        console.log(`[FS] File successfully deleted: ${filename}`);
    } catch (error) {
        console.error(
            `[FS Error] Could not delete file ${filename}: ${error.message}`,
        );
    }
}

module.exports = { deleteLogoFile };
