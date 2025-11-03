import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Flow {
  id: number;
  srcPort: number;
  dstPort: number;
  protocol: string;
  inBytes: number;
  outBytes: number;
  inPackets: number;
  outPackets: number;
  duration: string;
  prediction: string;
}

interface FlowTableProps {
  flows: Flow[];
}

const FlowTable = ({ flows }: FlowTableProps) => {
  return (
    <div className="card-elevated p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">
        Network Flow Details
      </h3>
      <ScrollArea className="h-[400px] w-full rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">ID</TableHead>
              <TableHead>Src Port</TableHead>
              <TableHead>Dst Port</TableHead>
              <TableHead>Protocol</TableHead>
              <TableHead>In Bytes</TableHead>
              <TableHead>Out Bytes</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {flows.map((flow) => (
              <TableRow key={flow.id}>
                <TableCell className="font-medium">{flow.id}</TableCell>
                <TableCell>{flow.srcPort}</TableCell>
                <TableCell>{flow.dstPort}</TableCell>
                <TableCell>
                  <Badge variant="outline">{flow.protocol}</Badge>
                </TableCell>
                <TableCell>{flow.inBytes.toLocaleString()}</TableCell>
                <TableCell>{flow.outBytes.toLocaleString()}</TableCell>
                <TableCell>{flow.duration}s</TableCell>
                <TableCell>
                  <Badge
                    variant={flow.prediction === "Attack" ? "destructive" : "default"}
                    className={
                      flow.prediction === "Normal"
                        ? "bg-success hover:bg-success/90"
                        : ""
                    }
                  >
                    {flow.prediction}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ScrollArea>
    </div>
  );
};

export default FlowTable;
