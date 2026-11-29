import Image from "next/image";

/** The softly blurred interior the glass window floats over. */
export function Backdrop() {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden bg-[rgb(120_110_100)]">
      <Image
        src="/images/src/interior.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="scale-105 object-cover blur-[3px]"
      />
      <div className="absolute inset-0 bg-white/10 transition-colors duration-500 dark:bg-black/55" />
    </div>
  );
}
