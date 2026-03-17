"use client";

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Shield, RefreshCw, Server, Search, Terminal, Zap, Power, PowerOff, BrainCircuit } from 'lucide-react';
import { MOCK_INTERFACES, MOCK_SHOW_RUN, FortiInterface } from '@/lib/mock-fortigate';
import { summarizeFortiGateConfig } from '@/ai/flows/summarize-fortigate-config';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from '@/hooks/use-toast';

export default function DashboardContent() {
  const [interfaces, setInterfaces] = useState<FortiInterface[]>(MOCK_INTERFACES);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [activeTab, setActiveTab] = useState('interfaces');

  const filteredInterfaces = interfaces.filter(i => 
    i.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.ip.includes(searchTerm)
  );

  const toggleInterface = (name: string) => {
    setInterfaces(prev => prev.map(i => {
      if (i.name === name) {
        const newStatus = i.status === 'up' ? 'down' : 'up';
        const translatedStatus = newStatus === 'up' ? 'ACTIVA' : 'INACTIVA';
        toast({
          title: `Interfaz ${name} actualizada`,
          description: `El estado ha cambiado a ${translatedStatus}`,
        });
        return { ...i, status: newStatus };
      }
      return i;
    }));
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      toast({ title: "Interfaces Sincronizadas", description: "Estado actualizado exitosamente desde FortiGate-50E." });
    }, 800);
  };

  const handleSummarize = async () => {
    setIsSummarizing(true);
    try {
      const result = await summarizeFortiGateConfig({ fortiGateConfig: MOCK_SHOW_RUN });
      setAiSummary(result.summary);
      toast({ title: "Resumen de IA Completado", description: "Configuración procesada con éxito." });
    } catch (error) {
      toast({ variant: "destructive", title: "Error de IA", description: "No se pudo procesar la configuración." });
    } finally {
      setIsSummarizing(false);
    }
  };

  return (
    <div className="flex-1 overflow-auto p-4 md:p-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Shield className="w-5 h-5 text-primary" />
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Dispositivo Conectado</span>
          </div>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold font-headline">FortiGate-50E-Oficina</h2>
            <Badge variant="outline" className="border-accent/50 text-accent font-mono">192.168.1.1</Badge>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing}>
            <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            Actualizar
          </Button>
          <Button variant="default" size="sm">
            <Server className="w-4 h-4 mr-2" />
            Gestionar Dispositivo
          </Button>
        </div>
      </header>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-secondary/50 p-1 border border-border">
          <TabsTrigger value="interfaces" className="data-[state=active]:bg-background data-[state=active]:text-primary">
            <Zap className="w-4 h-4 mr-2" />
            Interfaces
          </TabsTrigger>
          <TabsTrigger value="config" className="data-[state=active]:bg-background data-[state=active]:text-primary">
            <Terminal className="w-4 h-4 mr-2" />
            Config. en Ejecución
          </TabsTrigger>
        </TabsList>

        <TabsContent value="interfaces" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
          <Card className="border-border bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <div>
                <CardTitle className="text-lg font-semibold">Estado de Interfaces</CardTitle>
                <CardDescription>Monitoreo en vivo y controles administrativos</CardDescription>
              </div>
              <div className="relative w-full max-w-[240px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Filtrar interfaces..." 
                  className="pl-9 bg-background/50" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="text-muted-foreground border-b border-border">
                    <tr>
                      <th className="text-left py-3 px-4 font-medium">Nombre</th>
                      <th className="text-left py-3 px-4 font-medium">Estado</th>
                      <th className="text-left py-3 px-4 font-medium">Dirección IP</th>
                      <th className="text-left py-3 px-4 font-medium">Tipo</th>
                      <th className="text-left py-3 px-4 font-medium">Velocidad</th>
                      <th className="text-right py-3 px-4 font-medium">Acción</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredInterfaces.map((iface) => (
                      <tr key={iface.name} className="hover:bg-primary/5 transition-colors group">
                        <td className="py-4 px-4 font-semibold text-foreground">{iface.name}</td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${iface.status === 'up' ? 'bg-accent shadow-[0_0_8px_rgba(74,201,228,0.5)]' : 'bg-destructive shadow-[0_0_8px_rgba(239,68,68,0.5)]'}`} />
                            <span className={iface.status === 'up' ? 'text-accent' : 'text-destructive'}>
                              {iface.status === 'up' ? 'ACTIVA' : 'INACTIVA'}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-4 font-mono text-muted-foreground">{iface.ip}</td>
                        <td className="py-4 px-4 text-muted-foreground">{iface.type}</td>
                        <td className="py-4 px-4 text-muted-foreground">{iface.speed}</td>
                        <td className="py-4 px-4 text-right">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className={`h-8 w-8 transition-all ${iface.status === 'up' ? 'text-destructive hover:bg-destructive/10' : 'text-accent hover:bg-accent/10'}`}
                            onClick={() => toggleInterface(iface.name)}
                          >
                            {iface.status === 'up' ? <PowerOff className="w-4 h-4" /> : <Power className="w-4 h-4" />}
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="config" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 border-border bg-card/50 overflow-hidden">
              <CardHeader className="border-b border-border bg-background/30">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-primary" />
                    Configuración en Ejecución
                  </CardTitle>
                  <Button variant="outline" size="sm" onClick={() => {
                    navigator.clipboard.writeText(MOCK_SHOW_RUN);
                    toast({ title: "Copiado", description: "Configuración copiada al portapapeles." });
                  }}>Copiar al Portapapeles</Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <pre className="config-viewer p-6 text-xs overflow-auto max-h-[600px] font-code bg-background/50 text-foreground/90 leading-relaxed">
                  {MOCK_SHOW_RUN}
                </pre>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="border-border bg-primary/5 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-md font-semibold flex items-center gap-2">
                    <BrainCircuit className="w-5 h-5 text-primary" />
                    Asistente de IA
                  </CardTitle>
                  <CardDescription>Genere un resumen inteligente de su configuración actual usando Gemini.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    className="w-full shadow-lg shadow-primary/20 mb-4" 
                    onClick={handleSummarize}
                    disabled={isSummarizing}
                  >
                    {isSummarizing ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Zap className="w-4 h-4 mr-2" />}
                    {isSummarizing ? "Analizando Configuración..." : "Resumir con IA"}
                  </Button>
                  
                  {isSummarizing && (
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-[90%]" />
                      <Skeleton className="h-4 w-[85%]" />
                    </div>
                  )}

                  {aiSummary && !isSummarizing && (
                    <div className="p-4 rounded-lg bg-background/50 border border-primary/20 text-sm leading-relaxed text-muted-foreground animate-in zoom-in-95 duration-300">
                      <p className="whitespace-pre-line">{aiSummary}</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="border-border bg-card/50">
                <CardHeader>
                  <CardTitle className="text-md font-semibold">Info. del Dispositivo</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Modelo</span>
                    <span className="font-medium">FortiGate 50E</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Firmware</span>
                    <span className="font-medium">v7.2.1 build1244</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tiempo de Actividad</span>
                    <span className="font-medium">12d 4h 32m</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Serie</span>
                    <span className="font-mono">FGT50E-XF12-8822</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
