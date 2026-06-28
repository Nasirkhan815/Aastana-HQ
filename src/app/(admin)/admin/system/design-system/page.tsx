"use client"

import * as React from "react"
import { PageHeader } from "@/shared/components/ui/page-header"
import { Page, Container, Section, Stack, Inline, Grid } from "@/shared/components/layout"
import { Button } from "@/shared/components/ui/button"
import { Input } from "@/shared/components/ui/input"
import { Badge } from "@/shared/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card"
import { Checkbox } from "@/shared/components/ui/checkbox"
import { Switch } from "@/shared/components/ui/switch"
import { Label } from "@/shared/components/ui/label"
import { Alert, AlertDescription, AlertTitle } from "@/shared/components/ui/alert"
import { Skeleton } from "@/shared/components/ui/skeleton"
import { Fade, Slide, Scale, Collapse } from "@/shared/components/motion"
import { CardSkeleton, ListSkeleton } from "@/shared/components/ui/skeletons"
import { toast } from "sonner"
import { ThemeToggle } from "@/shared/components/theme-toggle"
import { AlertCircle, Info, CheckCircle2 } from "lucide-react"

export default function DesignSystemPage() {
  return (
    <Page>
      <Container size="xl">
        <PageHeader 
          title="Design System" 
          description="Aastana HQ OS UI primitives and components" 
          actions={<ThemeToggle />}
        />
        
        <Section>
          <Stack spacing="xl">
            
            {/* Colors */}
            <div id="colors">
              <h2 className="text-h2 mb-6">Colors</h2>
              <Grid cols={4} gap="md">
                {[
                  { name: "Primary", className: "bg-primary text-primary-foreground" },
                  { name: "Secondary", className: "bg-secondary text-secondary-foreground" },
                  { name: "Accent", className: "bg-accent text-accent-foreground" },
                  { name: "Muted", className: "bg-muted text-muted-foreground" },
                  { name: "Success", className: "bg-success text-success-foreground" },
                  { name: "Warning", className: "bg-warning text-warning-foreground" },
                  { name: "Error", className: "bg-error text-error-foreground" },
                  { name: "Info", className: "bg-info text-info-foreground" },
                  { name: "Background", className: "bg-background text-foreground border" },
                  { name: "Card", className: "bg-card text-card-foreground border" },
                ].map((color) => (
                  <div key={color.name} className={`h-24 rounded-lg flex items-center justify-center font-medium shadow-sm ${color.className}`}>
                    {color.name}
                  </div>
                ))}
              </Grid>
            </div>

            {/* Typography */}
            <div id="typography">
              <h2 className="text-h2 mb-6">Typography</h2>
              <Card>
                <CardContent className="pt-6 space-y-6">
                  <div className="text-display">Display (60px)</div>
                  <div className="text-h1">Heading 1 (48px)</div>
                  <div className="text-h2">Heading 2 (36px)</div>
                  <div className="text-h3">Heading 3 (30px)</div>
                  <div className="text-h4">Heading 4 (24px)</div>
                  <div className="text-body-lg">Body Large: The quick brown fox jumps over the lazy dog.</div>
                  <div className="text-body">Body: The quick brown fox jumps over the lazy dog.</div>
                  <div className="text-body-sm">Body Small: The quick brown fox jumps over the lazy dog.</div>
                  <div className="text-caption">Caption: The quick brown fox jumps over the lazy dog.</div>
                  <div className="text-label">Label</div>
                  <div className="text-code">const code = &quot;Hello World&quot;;</div>
                  <div className="font-nastaliq text-4xl">یہ ایک ٹیسٹ ہے (Nastaliq Placeholder)</div>
                </CardContent>
              </Card>
            </div>

            {/* Buttons */}
            <div id="buttons">
              <h2 className="text-h2 mb-6">Buttons</h2>
              <Card>
                <CardContent className="pt-6">
                  <Stack spacing="lg">
                    <Inline spacing="md">
                      <Button>Primary</Button>
                      <Button variant="secondary">Secondary</Button>
                      <Button variant="outline">Outline</Button>
                      <Button variant="ghost">Ghost</Button>
                      <Button variant="destructive">Destructive</Button>
                      <Button variant="link">Link</Button>
                    </Inline>
                    <Inline spacing="md">
                      <Button size="sm">Small</Button>
                      <Button size="default">Default</Button>
                      <Button size="lg">Large</Button>
                      <Button size="icon">
                        <CheckCircle2 className="h-4 w-4" />
                      </Button>
                    </Inline>
                    <Inline spacing="md">
                      <Button isLoading>Loading</Button>
                      <Button disabled>Disabled</Button>
                    </Inline>
                  </Stack>
                </CardContent>
              </Card>
            </div>

            {/* Inputs & Forms */}
            <div id="inputs">
              <h2 className="text-h2 mb-6">Inputs & Forms</h2>
              <Card>
                <CardContent className="pt-6">
                  <Grid cols={2} gap="lg">
                    <Stack spacing="sm">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" placeholder="john@example.com" />
                    </Stack>
                    <Stack spacing="sm">
                      <Label htmlFor="password">Password</Label>
                      <Input id="password" type="password" placeholder="••••••••" />
                    </Stack>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="terms" />
                      <Label htmlFor="terms">Accept terms and conditions</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch id="airplane-mode" />
                      <Label htmlFor="airplane-mode">Airplane Mode</Label>
                    </div>
                  </Grid>
                </CardContent>
              </Card>
            </div>

            {/* Feedback */}
            <div id="feedback">
              <h2 className="text-h2 mb-6">Feedback & Badges</h2>
              <Stack spacing="lg">
                <Inline spacing="md">
                  <Badge>Default</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="outline">Outline</Badge>
                  <Badge variant="destructive">Destructive</Badge>
                </Inline>
                
                <Grid cols={2} gap="md">
                  <Alert>
                    <Info className="h-4 w-4" />
                    <AlertTitle>Information</AlertTitle>
                    <AlertDescription>
                      This is an informative alert message.
                    </AlertDescription>
                  </Alert>
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>
                      This is a destructive alert message.
                    </AlertDescription>
                  </Alert>
                </Grid>

                <Card>
                  <CardHeader>
                    <CardTitle>Skeleton Loader</CardTitle>
                    <CardDescription>Used to indicate loading states for content.</CardDescription>
                  </CardHeader>
                  <CardContent className="flex items-center space-x-4">
                    <Skeleton className="h-12 w-12 rounded-full" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-[250px]" />
                      <Skeleton className="h-4 w-[200px]" />
                    </div>
                  </CardContent>
                </Card>
              </Stack>
            </div>

            {/* Motion & Experience */}
            <div id="motion">
              <h2 className="text-h2 mb-6">Motion & Experience</h2>
              <Stack spacing="lg">
                <Card>
                  <CardHeader>
                    <CardTitle>Transitions</CardTitle>
                    <CardDescription>Reusable Framer Motion wrappers</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Grid cols={4} gap="md">
                      <Fade show>
                        <div className="h-24 bg-primary/10 rounded-lg flex items-center justify-center font-medium border border-primary/20">Fade</div>
                      </Fade>
                      <Slide direction="up" show>
                        <div className="h-24 bg-primary/10 rounded-lg flex items-center justify-center font-medium border border-primary/20">Slide Up</div>
                      </Slide>
                      <Scale show>
                        <div className="h-24 bg-primary/10 rounded-lg flex items-center justify-center font-medium border border-primary/20">Scale</div>
                      </Scale>
                      <Collapse show>
                        <div className="h-24 bg-primary/10 rounded-lg flex items-center justify-center font-medium border border-primary/20">Collapse</div>
                      </Collapse>
                    </Grid>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Interactive Feedback</CardTitle>
                    <CardDescription>Toasts and standardized states</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Inline spacing="md">
                      <Button variant="outline" onClick={() => toast.success("Settings saved successfully")}>
                        Success Toast
                      </Button>
                      <Button variant="outline" onClick={() => toast.error("Failed to connect to server")}>
                        Error Toast
                      </Button>
                      <Button variant="outline" onClick={() => toast.info("New update is available")}>
                        Info Toast
                      </Button>
                      <Button variant="outline" onClick={() => toast.warning("Your session is about to expire")}>
                        Warning Toast
                      </Button>
                    </Inline>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Semantic Skeletons</CardTitle>
                    <CardDescription>Purpose-built loading states</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    <div>
                      <h4 className="text-h4 mb-4">Card Skeleton</h4>
                      <div className="w-1/2"><CardSkeleton /></div>
                    </div>
                    <div>
                      <h4 className="text-h4 mb-4">List Skeleton</h4>
                      <div className="w-1/2"><ListSkeleton items={2} /></div>
                    </div>
                  </CardContent>
                </Card>
              </Stack>
            </div>

          </Stack>
        </Section>
      </Container>
    </Page>
  )
}
