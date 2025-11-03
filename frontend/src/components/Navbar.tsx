import { Shield } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-card/95">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Shield className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">
              Network Intrusion Detection System
            </h1>
            <p className="text-xs text-muted-foreground">
              Real-time traffic analysis & threat detection
            </p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
