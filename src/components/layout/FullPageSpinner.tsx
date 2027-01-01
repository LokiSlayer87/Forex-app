const FullPageSpinner = () => (
  <div className="min-h-[60dvh] flex items-center justify-center" role="status" aria-label="Loading">
    <div className="animate-spin rounded-full h-10 w-10 border-2 border-primary/20 border-t-primary" />
  </div>
);

export default FullPageSpinner;
