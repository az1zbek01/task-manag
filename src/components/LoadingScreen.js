function LoadingScreen({ text = 'Loading...', fullscreen = false }) {
  return (
    <div className={fullscreen ? 'loading-screen fullscreen' : 'loading-screen'}>
      <div className="loading-box">
        <div className="loading-spinner" />
        <p>{text}</p>
      </div>
    </div>
  );
}

export default LoadingScreen;
