import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Loader2, Wand2, Download, Heart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface GeneratedIcon {
  id: string;
  concept: string;
  refinedPrompt: string;
  imageUrl: string;
  category: string;
  createdAt: string;
}

export default function IconGenerator() {
  const [concept, setConcept] = useState("Encourages teamwork");
  const [generatedIcon, setGeneratedIcon] = useState<GeneratedIcon | null>(null);
  const { toast } = useToast();

  const generateMutation = useMutation({
    mutationFn: async (concept: string) => {
      const response = await apiRequest("POST", "/api/icons/generate", { concept });
      return response.json() as Promise<GeneratedIcon>;
    },
    onSuccess: (data) => {
      setGeneratedIcon(data);
      toast({
        title: "Icon Generated Successfully!",
        description: "Your professional icon is ready to download.",
      });
    },
    onError: (error) => {
      console.error("Generation error:", error);
      toast({
        title: "Generation Failed",
        description: error instanceof Error ? error.message : "Unable to generate icon. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!concept.trim()) {
      toast({
        title: "Concept Required",
        description: "Please enter a concept description for your icon.",
        variant: "destructive",
      });
      return;
    }
    generateMutation.mutate(concept.trim());
  };

  const downloadImage = async (url: string, filename: string) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Unable to download the icon. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 mx-auto max-w-2xl" id="generator">
      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <Label htmlFor="concept-input" className="block text-left text-sm font-semibold text-gray-700 mb-3">
            Describe your icon concept
          </Label>
          <div className="relative">
            <Textarea
              id="concept-input"
              data-testid="input-concept"
              placeholder="e.g., Encourages teamwork, Modern data analytics, Cloud security shield, Creative collaboration..."
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-indigo focus:border-transparent resize-none h-24 transition-all duration-200"
              value={concept}
              onChange={(e) => setConcept(e.target.value)}
            />
            <div className="absolute bottom-3 right-3 text-xs text-gray-400">
              <span data-testid="text-character-count">{concept.length}</span> characters
            </div>
          </div>
        </div>

        <Button
          type="submit"
          disabled={generateMutation.isPending}
          className="w-full brand-gradient text-white font-semibold py-4 px-6 rounded-xl hover:shadow-lg transform hover:scale-[1.02] transition-all duration-200 flex items-center justify-center space-x-2"
          data-testid="button-generate"
        >
          {generateMutation.isPending ? (
            <>
              <Loader2 className="animate-spin h-5 w-5" />
              <span>Generating Icon...</span>
            </>
          ) : (
            <>
              <Wand2 className="h-5 w-5" />
              <span>Generate Professional Icon</span>
            </>
          )}
        </Button>
      </form>

      {generatedIcon && (
        <div className="mt-8 space-y-6" data-testid="results-container">
          {/* Refined Prompt Display */}
          <Card className="bg-gray-50 p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-2 flex items-center">
              <svg className="w-4 h-4 text-brand-indigo mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
              </svg>
              AI-Refined Prompt
            </h3>
            <p className="text-sm text-gray-600 italic" data-testid="text-refined-prompt">
              {generatedIcon.refinedPrompt}
            </p>
          </Card>

          {/* Generated Icon Display */}
          <div className="text-center">
            <div className="bg-white border-2 border-dashed border-gray-200 rounded-xl p-8 mb-4">
              <img
                src={generatedIcon.imageUrl}
                alt="Generated icon"
                className="w-64 h-64 mx-auto rounded-lg shadow-lg object-cover"
                data-testid="img-generated-icon"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                onClick={() => downloadImage(generatedIcon.imageUrl, `icon-${generatedIcon.id}.png`)}
                className="flex items-center justify-center space-x-2 bg-brand-emerald text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
                data-testid="button-download-png"
              >
                <Download className="h-4 w-4" />
                <span>Download PNG</span>
              </Button>
              <Button
                variant="outline"
                onClick={() => downloadImage(generatedIcon.imageUrl, `icon-${generatedIcon.id}.svg`)}
                className="flex items-center justify-center space-x-2 border-brand-emerald text-brand-emerald px-6 py-3 rounded-lg hover:bg-green-50 transition-colors"
                data-testid="button-download-svg"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h4a1 1 0 010 2H6.414l2.293 2.293a1 1 0 01-1.414 1.414L5 6.414V8a1 1 0 01-2 0V4zm9 1a1 1 0 010-2h4a1 1 0 011 1v4a1 1 0 01-2 0V6.414l-2.293 2.293a1 1 0 11-1.414-1.414L13.586 5H12zm-9 7a1 1 0 012 0v1.586l2.293-2.293a1 1 0 111.414 1.414L6.414 15H8a1 1 0 010 2H4a1 1 0 01-1-1v-4zm13-1a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 010-2h1.586l-2.293-2.293a1 1 0 111.414-1.414L15.586 13V12a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
                <span>Download SVG</span>
              </Button>
              <Button
                variant="outline"
                className="flex items-center justify-center space-x-2 border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
                data-testid="button-save"
              >
                <Heart className="h-4 w-4" />
                <span>Save</span>
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
