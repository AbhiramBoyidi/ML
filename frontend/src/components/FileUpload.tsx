import { useState, useCallback, useEffect } from "react";
import { Upload, FileText, Loader2, Shield } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { API_URL, checkBackendHealth } from "@/lib/config";

interface FileUploadProps {
  onAnalysisComplete: (results: any) => void;
}

const FileUpload = ({ onAnalysisComplete }: FileUploadProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [backendReady, setBackendReady] = useState<boolean | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    (async () => {
      const ok = await checkBackendHealth();
      setBackendReady(ok);
      if (!ok) {
        toast({
          title: "Backend not reachable",
          description: `Make sure the server is running at ${API_URL}`,
          variant: "destructive",
        });
      }
    })();
  }, [toast]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files?.[0]) {
      handleFile(files[0]);
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files?.[0]) {
      handleFile(files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (!file.name.endsWith(".pcap") && !file.name.endsWith(".pcapng")) {
      toast({
        title: "Invalid File Type",
        description: "Please upload a .pcap or .pcapng file",
        variant: "destructive",
      });
      return;
    }

    setSelectedFile(file);
    toast({
      title: "File Selected",
      description: `${file.name} (${(file.size / 1024).toFixed(2)} KB)`,
    });
  };

  const analyzeFile = async () => {
    if (!selectedFile) return;

    setIsAnalyzing(true);
    
    try {
      const formData = new FormData();
      formData.append('file', selectedFile);

      const response = await fetch(`${API_URL}/api/analyze`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to analyze file');
      }

      const results = await response.json();
      
      setIsAnalyzing(false);
      onAnalysisComplete(results);
      toast({
        title: "Analysis Complete",
        description: `Analyzed ${results.totalFlows} network flows. Found ${results.attackCount} potential attacks.`,
      });
    } catch (error: any) {
      setIsAnalyzing(false);
      toast({
        title: "Analysis Failed",
        description: error.message || "An error occurred while analyzing the file",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="stat-card max-w-2xl mx-auto">
      <div
        className={`border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 ${
          isDragging
            ? "border-primary bg-primary/5 scale-105"
            : "border-border hover:border-primary/50"
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          id="file-upload"
          className="hidden"
          accept=".pcap,.pcapng"
          onChange={handleFileSelect}
          disabled={isAnalyzing}
        />
        
        <label
          htmlFor="file-upload"
          className="cursor-pointer flex flex-col items-center gap-4"
        >
          {selectedFile ? (
            <FileText className="w-16 h-16 text-primary" />
          ) : (
            <Upload className="w-16 h-16 text-muted-foreground" />
          )}
          
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              {selectedFile ? selectedFile.name : "Upload PCAP File"}
            </h3>
            <p className="text-muted-foreground">
              {selectedFile
                ? `${(selectedFile.size / 1024).toFixed(2)} KB`
                : "Drag and drop or click to select a .pcap file"}
            </p>
          </div>
        </label>
      </div>

      {selectedFile && (
        <Button
          onClick={analyzeFile}
          disabled={isAnalyzing || backendReady === false}
          className="w-full mt-6 h-12 text-base"
          size="lg"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Analyzing Traffic...
            </>
          ) : (
            <>
              <Shield className="w-5 h-5 mr-2" />
              Analyze Network Traffic
            </>
          )}
        </Button>
      )}
    </div>
  );
};

export default FileUpload;
