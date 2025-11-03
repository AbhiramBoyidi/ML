import { Activity, AlertTriangle, CheckCircle2 } from "lucide-react";

interface SummaryCardsProps {
  totalFlows: number;
  attackCount: number;
  normalCount: number;
}

const SummaryCards = ({ totalFlows, attackCount, normalCount }: SummaryCardsProps) => {
  const attackPercentage = ((attackCount / totalFlows) * 100).toFixed(1);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
      <div className="stat-card">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Total Flows</p>
            <h3 className="text-3xl font-bold text-foreground">{totalFlows}</h3>
          </div>
          <div className="p-3 rounded-lg bg-primary/10">
            <Activity className="w-6 h-6 text-primary" />
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-4">
          Network traffic analyzed
        </p>
      </div>

      <div className="stat-card">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Attacks Detected</p>
            <h3 className="text-3xl font-bold text-destructive">{attackCount}</h3>
          </div>
          <div className="p-3 rounded-lg bg-destructive/10">
            <AlertTriangle className="w-6 h-6 text-destructive" />
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-4">
          {attackPercentage}% of total traffic
        </p>
      </div>

      <div className="stat-card">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Normal Traffic</p>
            <h3 className="text-3xl font-bold text-success">{normalCount}</h3>
          </div>
          <div className="p-3 rounded-lg bg-success/10">
            <CheckCircle2 className="w-6 h-6 text-success" />
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-4">
          {(100 - parseFloat(attackPercentage)).toFixed(1)}% of total traffic
        </p>
      </div>
    </div>
  );
};

export default SummaryCards;
