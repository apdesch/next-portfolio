// One SVG path with a 1×1 square for each dark module of a QR code grid (rows of
// true for dark). A single path draws faster than hundreds of separate rectangles.
const getQrCodePath = (modules: boolean[][]): string =>
  modules
    .flatMap((row, rowIndex) =>
      row.map((isDark, columnIndex) =>
        isDark ? `M${columnIndex} ${rowIndex}h1v1h-1z` : "",
      ),
    )
    .join("");

export default getQrCodePath;
