export default function PhoneFrame() {
  return (
    <div
      className="
        relative
        hidden
        lg:block
        w-[380px]
        h-[581px]
        bg-no-repeat
        bg-center
      "
      style={{
        backgroundImage:
          "url(https://www.instagram.com/static/images/homepage/home-phones.png/43cc71bb1b43.png)",
      }}
    >
      {/* screen image inside phone */}
      <img
        src="https://thumbs.dreamstime.com/b/hand-holds-mobile-phone-instagram-app-its-screen-kiev-ukraine-january-american-photo-video-sharing-social-246602234.jpg"
        alt="Instagram preview"
        className="
          absolute
          top-[77px]
          right-[10px]
          w-[248px]
          h-[435px]
          object-cover
          rounded-[2px]
        "
        loading="lazy"
      />
    </div>
  );
}
