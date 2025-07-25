import { useState, useRef } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Headphones, Download, Play, Pause, Volume2, Loader2, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { AIModel } from "@shared/schema";

interface PodcastModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedText: string;
  selectedModel: AIModel;
}

interface PodcastResult {
  id: number;
  script: string;
  audioUrl?: string;
  isDefaultMode: boolean;
  timestamp: string;
}

interface VoiceOption {
  name: string;
  displayName: string;
  gender: string;
}

const VOICE_OPTIONS: VoiceOption[] = [
  { name: 'en-US-JennyNeural', displayName: 'Jenny (Female)', gender: 'female' },
  { name: 'en-US-DavisNeural', displayName: 'Davis (Male)', gender: 'male' },
  { name: 'en-US-AriaNeural', displayName: 'Aria (Female)', gender: 'female' },
  { name: 'en-US-GuyNeural', displayName: 'Guy (Male)', gender: 'male' },
  { name: 'en-US-JaneNeural', displayName: 'Jane (Female)', gender: 'female' },
  { name: 'en-US-JasonNeural', displayName: 'Jason (Male)', gender: 'male' }
];

export default function PodcastModal({ isOpen, onClose, selectedText, selectedModel }: PodcastModalProps) {
  const [isDefaultMode, setIsDefaultMode] = useState(true);
  const [customInstructions, setCustomInstructions] = useState("");
  const [selectedVoice, setSelectedVoice] = useState('en-US-JennyNeural');
  const [isGenerating, setIsGenerating] = useState(false);
  const [podcastResult, setPodcastResult] = useState<PodcastResult | null>(null);
  const [isPreview, setIsPreview] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const { toast } = useToast();

  const generatePodcast = async () => {
    if (!selectedText.trim()) {
      toast({
        title: "Error",
        description: "Please select some text first",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    try {
      const response = await apiRequest("/api/generate-podcast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sourceText: selectedText,
          customInstructions: isDefaultMode ? undefined : customInstructions,
          isDefaultMode,
          voice: selectedVoice,
          model: selectedModel
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setPodcastResult(data.podcast);
        setIsPreview(data.isPreview);
        
        if (data.isPreview) {
          toast({
            title: "Preview Generated",
            description: "Register to access the full podcast with audio",
          });
        } else {
          toast({
            title: "Podcast Generated",
            description: "Your podcast is ready to play and download",
          });
        }
      } else {
        const error = await response.json();
        throw new Error(error.error || "Failed to generate podcast");
      }
    } catch (error) {
      console.error("Podcast generation error:", error);
      toast({
        title: "Generation Failed",
        description: error instanceof Error ? error.message : "Failed to generate podcast",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePlayPause = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleAudioTimeUpdate = () => {
    if (audioRef.current) {
      setAudioProgress(audioRef.current.currentTime);
    }
  };

  const handleAudioLoadedMetadata = () => {
    if (audioRef.current) {
      setAudioDuration(audioRef.current.duration);
    }
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
    setAudioProgress(0);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const newTime = percent * audioDuration;
    
    audioRef.current.currentTime = newTime;
    setAudioProgress(newTime);
  };

  const downloadScript = () => {
    if (!podcastResult) return;
    
    const blob = new Blob([podcastResult.script], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `podcast-script-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const downloadAudio = () => {
    if (!podcastResult?.audioUrl) return;
    
    const a = document.createElement('a');
    a.href = podcastResult.audioUrl;
    a.download = `podcast-${Date.now()}.mp3`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const reset = () => {
    setPodcastResult(null);
    setIsPreview(false);
    setIsPlaying(false);
    setAudioProgress(0);
    setAudioDuration(0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Headphones className="w-5 h-5" />
            <span>🎧 Generate Podcast</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {!podcastResult ? (
            <div className="space-y-4">
              {/* Mode Selection */}
              <div className="flex items-center space-x-2">
                <Switch
                  id="mode-switch"
                  checked={isDefaultMode}
                  onCheckedChange={setIsDefaultMode}
                />
                <Label htmlFor="mode-switch">
                  {isDefaultMode ? "Default Mode" : "Custom Mode"}
                </Label>
              </div>

              {/* Default Mode Description */}
              {isDefaultMode && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Default Podcast Format</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm space-y-1">
                    <p>• Brief summary of the text</p>
                    <p>• Analysis of strengths and weaknesses</p>
                    <p>• Possible objections and counter-objections</p>
                    <p>• What readers might gain from the text</p>
                    <p>• What they may find challenging</p>
                    <p>• Five representative quotations read aloud</p>
                  </CardContent>
                </Card>
              )}

              {/* Custom Instructions */}
              {!isDefaultMode && (
                <div className="space-y-2">
                  <Label htmlFor="custom-instructions">Custom Instructions</Label>
                  <Textarea
                    id="custom-instructions"
                    placeholder="E.g., 'Rewrite as a snarky dialogue between two philosophers' or 'Create a debate-style podcast with opposing viewpoints'"
                    value={customInstructions}
                    onChange={(e) => setCustomInstructions(e.target.value)}
                    rows={3}
                  />
                </div>
              )}

              {/* Voice Selection */}
              <div className="space-y-2">
                <Label htmlFor="voice-select">Voice</Label>
                <Select value={selectedVoice} onValueChange={setSelectedVoice}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a voice" />
                  </SelectTrigger>
                  <SelectContent>
                    {VOICE_OPTIONS.map((voice) => (
                      <SelectItem key={voice.name} value={voice.name}>
                        {voice.displayName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Source Text Preview */}
              <div className="space-y-2">
                <Label>Source Text ({selectedText.split(' ').length} words)</Label>
                <ScrollArea className="h-24 w-full border rounded-md p-3">
                  <p className="text-sm text-muted-foreground">
                    {selectedText.substring(0, 200)}...
                  </p>
                </ScrollArea>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Audio Player */}
              {podcastResult.audioUrl && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm flex items-center space-x-2">
                      <Volume2 className="w-4 h-4" />
                      <span>Podcast Audio {isPreview && "(30-second preview)"}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <audio
                      ref={audioRef}
                      src={podcastResult.audioUrl}
                      onTimeUpdate={handleAudioTimeUpdate}
                      onLoadedMetadata={handleAudioLoadedMetadata}
                      onEnded={handleAudioEnded}
                    />
                    
                    <div className="flex items-center space-x-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handlePlayPause}
                      >
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </Button>
                      
                      <div className="flex-1">
                        <div 
                          className="h-2 bg-gray-200 rounded-full cursor-pointer"
                          onClick={handleSeek}
                        >
                          <div 
                            className="h-2 bg-blue-600 rounded-full"
                            style={{ width: `${(audioProgress / audioDuration) * 100}%` }}
                          />
                        </div>
                      </div>
                      
                      <span className="text-sm text-muted-foreground">
                        {formatTime(audioProgress)} / {formatTime(audioDuration)}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Script Preview */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">
                    Podcast Script {isPreview && "(Preview)"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-64 w-full">
                    <div className="text-sm whitespace-pre-wrap">
                      {podcastResult.script}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="flex space-x-2">
                <Button variant="outline" onClick={downloadScript}>
                  <Download className="w-4 h-4 mr-2" />
                  Download Script
                </Button>
                
                {podcastResult.audioUrl && !isPreview && (
                  <Button variant="outline" onClick={downloadAudio}>
                    <Download className="w-4 h-4 mr-2" />
                    Download Audio
                  </Button>
                )}
                
                <Button variant="outline" onClick={reset}>
                  Generate New Podcast
                </Button>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          {!podcastResult ? (
            <div className="flex space-x-2">
              <Button variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button 
                onClick={generatePodcast} 
                disabled={isGenerating || (!isDefaultMode && !customInstructions.trim())}
              >
                {isGenerating && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Generate Podcast
              </Button>
            </div>
          ) : (
            <Button variant="outline" onClick={handleClose}>
              Close
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}