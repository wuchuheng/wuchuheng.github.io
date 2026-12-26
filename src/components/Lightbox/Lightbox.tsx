import React, { useState } from "react";
import ImageViewer from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";

interface Props {
  url: string;
  alt?: string;
  width?: number;
}

export default function Lightbox({ url, alt = "", width }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <button
        type="button"
        aria-label={alt || "Enlarge image"}
        onClick={() => setOpen(true)}
        style={{ border: 0, background: "none", padding: 0, cursor: "zoom-in" }}
      >
        <img
          src={url}
          alt={alt}
          style={{ width: width == null ? undefined : `${width}rem` }}
        />
      </button>
      {open && (
        <ImageViewer
          open
          close={() => setOpen(false)}
          slides={[{ src: url, alt }]}
          plugins={[Zoom]}
          carousel={{ finite: true }}
          controller={{ closeOnBackdropClick: true }}
          render={{ buttonPrev: () => null, buttonNext: () => null }}
        />
      )}
    </div>
  );
}
