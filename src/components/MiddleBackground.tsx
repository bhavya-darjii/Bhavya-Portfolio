// Oversized, cropped custom BD letterforms. Real SVG geometry instead of
// an animated aurora or an image, with a single understated turquoise keyline.
export function MiddleBackground() {
  return (
    <div className="middle-monogram-background" aria-hidden="true">
      <div className="middle-monogram-viewport">
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1672 940"
          preserveAspectRatio="xMidYMid slice"
          focusable="false"
          aria-hidden="true"
        >
          <path
            fill="#18191a"
            fillRule="evenodd"
            d="M-65 -76H338C576 -76 743 6 726 178C717 268 642 326 553 348C660 378 722 448 707 546C681 731 500 873 254 1007H-235L-65 -76ZM274 160L251 309H375C452 309 495 276 500 225C506 180 468 160 408 160H274ZM225 480L188 727H332C427 727 486 685 497 607C508 527 466 480 371 480H225Z"
          />
          <path
            fill="#171819"
            fillRule="evenodd"
            d="M803 -6H1116C1412 -6 1602 138 1593 382C1582 695 1382 919 1060 985H645L803 -6ZM1034 161L941 733H1064C1240 733 1344 595 1364 422C1383 253 1304 161 1152 161H1034Z"
          />
          <path
            d="M932 0H1116C1412 0 1602 138 1593 382"
            fill="none"
            stroke="#00aeb6"
            strokeOpacity="0.85"
            strokeWidth="0.9"
            vectorEffect="non-scaling-stroke"
          />
          <circle cx="1608" cy="856" r="63" fill="#171819" />
        </svg>
      </div>
    </div>
  );
}
