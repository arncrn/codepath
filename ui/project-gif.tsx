import { useEffect, useState } from "react";
import { readProjectGif } from "./api";

/** Data comes only from the owning service's bounded local-GIF reader. */
export function ProjectGif({ href, alt }: { href: string; alt: string }) {
  const [image, setImage] = useState<{
    href: string;
    url?: string;
    width?: number;
    height?: number;
    failed?: boolean;
  } | null>(null);
  useEffect(() => {
    let retired = false;
    void readProjectGif(href).then(
      (gif) => {
        if (retired) return;
        // Never take an arbitrary URL/mime from Markdown or a host response.
        if (
          !gif ||
          typeof gif.base64 !== "string" ||
          gif.base64.length > 12 * 1024 * 1024 ||
          !/^[A-Za-z0-9+/]+={0,2}$/.test(gif.base64) ||
          !Number.isInteger(gif.width) ||
          !Number.isInteger(gif.height) ||
          gif.width < 1 ||
          gif.height < 1 ||
          gif.width * gif.height > 1920 * 1080
        ) {
          setImage({ href, failed: true });
          return;
        }
        setImage({
          href,
          url: "data:image/gif;base64," + gif.base64,
          width: gif.width,
          height: gif.height,
        });
      },
      () => {
        if (!retired) setImage({ href, failed: true });
      }
    );
    return () => {
      retired = true;
    };
  }, [href]);
  const current = image?.href === href ? image : null;
  return current?.url && !current.failed ? (
    <img
      className="project-gif"
      src={current.url}
      alt={alt}
      width={current.width}
      height={current.height}
      loading="lazy"
      onError={() =>
        setImage((state) =>
          state?.href === href ? { href, failed: true } : state
        )
      }
    />
  ) : (
    <span className="project-gif-fallback">
      {alt}
      {current?.failed
        ? " — GIF unavailable. Check the local file or reopen Codepath after updating."
        : " — Loading GIF…"}
    </span>
  );
}
