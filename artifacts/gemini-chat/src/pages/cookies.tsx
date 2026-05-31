import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Copy, Check, Cookie, Upload, AlertTriangle } from "lucide-react";
import { useParseCookies } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

export default function CookiesPage() {
  const [cookieText, setCookieText] = useState("");
  const [copied, setCopied] = useState<string | null>(null);
  const [, setLocation] = useLocation();
  const parseCookies = useParseCookies();

  const handleParse = () => {
    if (!cookieText.trim()) return;
    parseCookies.mutate({ data: { cookieFile: cookieText } });
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  const result = parseCookies.data;
  const isLoading = parseCookies.isPending;
  const error = parseCookies.error as { data?: { error?: string } } | null;

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden">
      <div className="flex-1 flex flex-col max-w-3xl mx-auto w-full h-full">
        {/* Header */}
        <header className="h-14 flex items-center px-4 border-b border-border shrink-0">
          <Button variant="ghost" size="icon" onClick={() => setLocation("/")} className="mr-2">
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <Cookie className="w-5 h-5 text-primary mr-2" />
          <h1 className="font-semibold text-foreground">Cookie Parser</h1>
        </header>

        <ScrollArea className="flex-1 px-4 py-6">
          <div className="space-y-6">
            {/* Input Section */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-foreground">
                  Paste your Netscape cookie file
                </label>
                <span className="text-xs text-muted-foreground">
                  From gemini.google.com
                </span>
              </div>
              <Textarea
                value={cookieText}
                onChange={(e) => setCookieText(e.target.value)}
                placeholder={`# Netscape HTTP Cookie File\n.google.com\tTRUE\t/\tTRUE\t...\t__Secure-1PSID\t...`}
                className="min-h-[200px] font-mono text-sm bg-card border-border resize-none"
              />
              <div className="flex items-center gap-2">
                <Button
                  onClick={handleParse}
                  disabled={!cookieText.trim() || isLoading}
                  className="gap-2"
                >
                  <Upload className="w-4 h-4" />
                  {isLoading ? "Parsing..." : "Parse Cookies"}
                </Button>
                {cookieText && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setCookieText("")}
                    className="text-muted-foreground"
                  >
                    Clear
                  </Button>
                )}
              </div>
            </motion.div>

            {/* Error */}
            {error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-4 rounded-lg border border-destructive/30 bg-destructive/10 text-destructive flex items-start gap-3"
              >
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <div className="font-medium text-sm">Error</div>
                  <div className="text-sm opacity-90">
                    {error?.data?.error || "Failed to parse cookies"}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Results */}
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                {/* Important Cookies */}
                <div className="p-4 rounded-xl border border-primary/20 bg-primary/5 space-y-3">
                  <div className="text-sm font-medium text-primary mb-2">
                    Important Cookies (Copy these)
                  </div>

                  {/* PSID */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-foreground">GEMINI_PSID</span>
                      <Badge variant="default" className="text-[10px] h-5">Required</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 p-2 rounded bg-black/40 text-xs font-mono text-primary truncate">
                        {result.psid}
                      </code>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 shrink-0"
                        onClick={() => handleCopy(result.psid, "psid")}
                      >
                        {copied === "psid" ? (
                          <Check className="w-4 h-4 text-green-500" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>

                  {/* PSIDTS */}
                  {result.psidts && (
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-foreground">GEMINI_PSIDTS</span>
                        <Badge variant="secondary" className="text-[10px] h-5">Optional</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <code className="flex-1 p-2 rounded bg-black/40 text-xs font-mono text-muted-foreground truncate">
                          {result.psidts}
                        </code>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 shrink-0"
                          onClick={() => result.psidts && handleCopy(result.psidts, "psidts")}
                        >
                          {copied === "psidts" ? (
                            <Check className="w-4 h-4 text-green-500" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* PSIDCC */}
                  {result.psidcc && (
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-foreground">GEMINI_PSIDCC</span>
                        <Badge variant="secondary" className="text-[10px] h-5">Optional</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <code className="flex-1 p-2 rounded bg-black/40 text-xs font-mono text-muted-foreground truncate">
                          {result.psidcc}
                        </code>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 shrink-0"
                          onClick={() => result.psidcc && handleCopy(result.psidcc, "psidcc")}
                        >
                          {copied === "psidcc" ? (
                            <Check className="w-4 h-4 text-green-500" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                  )}
                </div>

                {/* All Cookies Table */}
                <div className="space-y-2">
                  <div className="text-sm font-medium text-foreground">All Cookies</div>
                  <div className="rounded-lg border border-border overflow-hidden">
                    <div className="grid grid-cols-[1fr_2fr_1fr_auto] gap-2 p-2 text-xs font-medium text-muted-foreground bg-card border-b border-border">
                      <span>Name</span>
                      <span>Value</span>
                      <span>Domain</span>
                      <span></span>
                    </div>
                    <ScrollArea className="max-h-[300px]">
                      {result.allCookies.map((cookie, i) => (
                        <div
                          key={i}
                          className={`grid grid-cols-[1fr_2fr_1fr_auto] gap-2 p-2 text-xs items-center border-b border-border/50 ${
                            cookie.important ? "bg-primary/5" : ""
                          }`}
                        >
                          <span className="font-medium truncate">{cookie.name}</span>
                          <code className="truncate text-muted-foreground">{cookie.value}</code>
                          <span className="text-muted-foreground truncate">{cookie.domain}</span>
                          {cookie.important && (
                            <Badge variant="default" className="text-[10px] h-4 px-1">Important</Badge>
                          )}
                        </div>
                      ))}
                    </ScrollArea>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
