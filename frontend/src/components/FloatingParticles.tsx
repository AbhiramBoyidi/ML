const FloatingParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
      {/* Animated background particles */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-pulse" 
           style={{ animationDelay: "0s", animationDuration: "3s" }} />
      <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 bg-primary rounded-full animate-pulse" 
           style={{ animationDelay: "1s", animationDuration: "4s" }} />
      <div className="absolute bottom-1/4 left-1/3 w-2.5 h-2.5 bg-primary rounded-full animate-pulse" 
           style={{ animationDelay: "2s", animationDuration: "3.5s" }} />
      <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-primary rounded-full animate-pulse" 
           style={{ animationDelay: "0.5s", animationDuration: "4.5s" }} />
      <div className="absolute bottom-1/3 right-1/2 w-2 h-2 bg-primary rounded-full animate-pulse" 
           style={{ animationDelay: "1.5s", animationDuration: "3s" }} />
      
      {/* Network connection lines */}
      <svg className="absolute inset-0 w-full h-full">
        <line x1="25%" y1="25%" x2="33%" y2="33%" 
              stroke="hsl(var(--primary))" strokeWidth="1" opacity="0.2" 
              className="animate-pulse" />
        <line x1="75%" y1="33%" x2="66%" y2="50%" 
              stroke="hsl(var(--primary))" strokeWidth="1" opacity="0.2" 
              className="animate-pulse" style={{ animationDelay: "1s" }} />
        <line x1="33%" y1="75%" x2="50%" y2="66%" 
              stroke="hsl(var(--primary))" strokeWidth="1" opacity="0.2" 
              className="animate-pulse" style={{ animationDelay: "2s" }} />
      </svg>
    </div>
  );
};

export default FloatingParticles;
