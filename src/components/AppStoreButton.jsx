const AppStoreButtons = () => {
  return (
    <div className="flex items-center justify-center gap-4 mt-4">
      <a 
        href="https://apps.apple.com/app/instagram/id389801252" 
        target="_blank" 
        rel="noopener noreferrer"
        className="hover:opacity-80 transition-opacity"
      >
        <img
          src="https://static.cdninstagram.com/rsrc.php/v3/yz/r/c5Rp7Ym-Klz.png"
          alt="Download on the App Store"
          className="h-10 object-contain"
        />
      </a>
      <a 
        href="https://play.google.com/store/apps/details?id=com.instagram.android" 
        target="_blank" 
        rel="noopener noreferrer"
        className="hover:opacity-80 transition-opacity"
      >
        <img
          src="https://static.cdninstagram.com/rsrc.php/v3/yw/r/LBxTdceDfgS.png"
          alt="Get it on Google Play"
          className="h-10 object-contain"
        />
      </a>
    </div>
  );
};

export default AppStoreButtons;