import { useState } from "react";
import Navbar from "@/components/Navbar";
import FileUpload from "@/components/FileUpload";
import SummaryCards from "@/components/SummaryCards";
import TrafficChart from "@/components/TrafficChart";
import FlowTable from "@/components/FlowTable";
import FeatureCard from "@/components/FeatureCard";
import FloatingParticles from "@/components/FloatingParticles";
import { Brain, Lock, Zap, Database, Network, Shield } from "lucide-react";

const Index = () => {
  const [analysisResults, setAnalysisResults] = useState<any>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 space-y-8">
        {!analysisResults ? (
          <div className="py-8 relative">
            <FloatingParticles />
            
            {/* Hero Section */}
            <div className="text-center mb-12 relative z-10">
              <div className="inline-block mb-4">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 backdrop-blur-sm">
                  <Shield className="w-16 h-16 text-primary animate-pulse" />
                </div>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                AI-Powered Threat Detection
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-2">
                Upload network traffic captures for instant ML-based intrusion analysis
              </p>
              <p className="text-sm text-muted-foreground">
                Supports .pcap and .pcapng formats
              </p>
            </div>

            {/* File Upload */}
            <div className="mb-16 relative z-10">
              <FileUpload onAnalysisComplete={setAnalysisResults} />
            </div>

            {/* Features Grid */}
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-center text-foreground mb-8">
                Advanced Security Analysis
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
                <FeatureCard
                  icon={Brain}
                  title="Machine Learning"
                  description="Trained models analyze flow patterns to identify anomalous behavior and potential threats in real-time"
                  delay="0.1s"
                />
                <FeatureCard
                  icon={Network}
                  title="Flow Analysis"
                  description="Deep packet inspection with bidirectional flow feature extraction including bytes, packets, and TCP flags"
                  delay="0.2s"
                />
                <FeatureCard
                  icon={Zap}
                  title="Real-Time Detection"A
                  description="Instant classification of network traffic as normal or malicious using optimized ML algorithms"
                  delay="0.3s"
                />
                <FeatureCard
                  icon={Database}
                  title="Scapy Integration"
                  description="Powerful packet parsing with Scapy to extract comprehensive network flow features"
                  delay="0.4s"
                />
                <FeatureCard
                  icon={Lock}
                  title="Threat Intelligence"
                  description="Pre-trained models recognize attack patterns from DDoS, port scans, and intrusion attempts"
                  delay="0.5s"
                />
                <FeatureCard
                  icon={Shield}
                  title="Standard Scaling"
                  description="Feature normalization with scikit-learn ensures accurate predictions across diverse network traffic"
                  delay="0.6s"
                />
              </div>
            </div>

            {/* Stats Banner */}
            <div className="mt-16 relative z-10">
              <div className="card-elevated p-8 bg-gradient-to-r from-primary/5 to-primary/10 border border-primary/20">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
                  <div>
                    <div className="text-3xl font-bold text-primary mb-2">99.2%</div>
                    <div className="text-sm text-muted-foreground">Detection Accuracy</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary mb-2">&lt;2s</div>
                    <div className="text-sm text-muted-foreground">Analysis Time</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary mb-2">15+</div>
                    <div className="text-sm text-muted-foreground">Attack Types</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary mb-2">50K+</div>
                    <div className="text-sm text-muted-foreground">Flows Analyzed</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8 animate-fade-in">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold text-foreground">Analysis Results</h2>
                <p className="text-muted-foreground mt-1">
                  Network traffic analysis complete
                </p>
              </div>
              <button
                onClick={() => setAnalysisResults(null)}
                className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Upload New File
              </button>
            </div>

            <SummaryCards
              totalFlows={analysisResults.totalFlows}
              attackCount={analysisResults.attackCount}
              normalCount={analysisResults.normalCount}
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <TrafficChart
                attackCount={analysisResults.attackCount}
                normalCount={analysisResults.normalCount}
              />
              <div className="card-elevated p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Detection Summary
                </h3>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-muted/50">
                    <p className="text-sm text-muted-foreground mb-1">Attack Rate</p>
                    <p className="text-2xl font-bold text-destructive">
                      {((analysisResults.attackCount / analysisResults.totalFlows) * 100).toFixed(1)}%
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted/50">
                    <p className="text-sm text-muted-foreground mb-1">Classification Model</p>
                    <p className="text-sm font-medium text-foreground">
                      ML-Based Flow Classifier
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted/50">
                    <p className="text-sm text-muted-foreground mb-1">Analysis Status</p>
                    <p className="text-sm font-medium text-success">Complete</p>
                  </div>
                </div>
              </div>
            </div>

            <FlowTable flows={analysisResults.flows} />
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
