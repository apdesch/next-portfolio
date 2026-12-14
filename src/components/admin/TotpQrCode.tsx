import type { FC } from "react";
import { encode } from "uqr";
import getQrCodePath from "@/lib/getQrCodePath";

type TotpQrCodeProps = { totpUri: string };

// The standard blank margin, in modules, that cameras need to find the code. Low error
// correction suits a code on a screen (nothing to smudge or tear) and keeps the squares
// bigger, which phone cameras read more easily.
const quietZoneModules = 4;

// The authenticator setup link as a QR code, drawn in the browser: the link holds the
// secret, so it never goes to an online QR service. Always black on white, even in dark
// mode, because phone cameras read that most reliably.
const TotpQrCode: FC<TotpQrCodeProps> = ({ totpUri }) => {
  const { data, size } = encode(totpUri, {
    ecc: "L",
    border: quietZoneModules,
  });
  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label="QR code to scan with your authenticator app"
      className="size-48 rounded-md"
    >
      <rect width={size} height={size} fill="white" />
      <path d={getQrCodePath(data)} fill="black" />
    </svg>
  );
};

export default TotpQrCode;
