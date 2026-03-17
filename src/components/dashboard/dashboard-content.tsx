"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription, 
  DialogFooter,
  DialogClose
} from '@/components/ui/dialog';
import { 
  Shield, 
  RefreshCw, 
  Server, 
  Search, 
  Terminal, 
  Zap, 
  Power, 
  PowerOff,
  Settings,
  Cpu,
  Save,
  RotateCcw,
  Info,
  Home
} from 'lucide-react';
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { MOCK_INTERFACES, MOCK_SHOW_RUN, FortiInterface } from '@/lib/mock-fortigate';
import { toast } from '@/hooks/use-toast';

export default function DashboardContent() {
  const [interfaces, setInterfaces] = useState<FortiInterface[]>(MOCK_INTERFACES);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isConfigRefreshing, setIsConfigRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('interfaces');
  const [isManageDialogOpen, setIsManageDialogOpen] = useState(false);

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
          description: `El estado operativo ha cambiado a ${translatedStatus} de forma segura.`,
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
      toast({ 
        title: "Interfaces Sincronizadas", 
        description: "Estado actualizado exitosamente desde el hardware FortiGate-50E." 
      });
    }, 800);
  };

  const handleRefreshConfig = () => {
    setIsConfigRefreshing(true);
    setTimeout(() => {
      setIsConfigRefreshing(false);
      toast({ 
        title: "Configuración Actualizada", 
        description: "Se ha recuperado la última configuración 'show run' del sistema." 
      });
    }, 1200);
  };

  const handleAdminAction = (action: string) => {
    toast({
      title: "Acción Administrativa Iniciada",
      description: `Procesando: ${action}. Por favor, espere a la confirmación del sistema.`,
    });
    setIsManageDialogOpen(false);
  };

  return (
    <div className="flex-1 overflow-auto p-4 md:p-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Shield className="w-5 h-5 text-primary" />
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Dispositivo en Línea</span>
          </div>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold font-headline">FortiGate-50E-Oficina</h2>
            <Badge variant="outline" className="border-accent/50 text-accent font-mono">192.168.1.1</Badge>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
              <Home className="w-4 h-4 mr-2" />
              Inicio
            </Button>
          </Link>
          <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing}>
            <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            Sincronizar
          </Button>
          <Button variant="default" size="sm" onClick={() => setIsManageDialogOpen(true)}>
            <Server className="w-4 h-4 mr-2" />
            Gestionar Dispositivo
          </Button>
        </div>
      </header>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-secondary/50 p-1 border border-border">
          <TabsTrigger value="interfaces" className="data-[state=active]:bg-background data-[state=active]:text-primary">
            <Zap className="w-4 h-4 mr-2" />
            Interfaces de Red
          </TabsTrigger>
          <TabsTrigger value="config" className="data-[state=active]:bg-background data-[state=active]:text-primary">
            <Terminal className="w-4 h-4 mr-2" />
            Configuración Activa
          </TabsTrigger>
        </TabsList>

        <TabsContent value="interfaces" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
          <Card className="border-border bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <div>
                <CardTitle className="text-lg font-semibold">Estado de Interfaces</CardTitle>
                <CardDescription>Monitoreo técnico y control administrativo de puertos físicos</CardDescription>
              </div>
              <div className="relative w-full max-w-[240px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Buscar interfaz o IP..." 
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
                      <th className="text-left py-3 px-4 font-medium">Estado Operativo</th>
                      <th className="text-left py-3 px-4 font-medium">Dirección IP / Máscara</th>
                      <th className="text-left py-3 px-4 font-medium">Tipo</th>
                      <th className="text-left py-3 px-4 font-medium">Capacidad</th>
                      <th className="text-right py-3 px-4 font-medium">Acción</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredInterfaces.map((iface) => (
                      <tr key={iface.name} className="hover:bg-primary/5 transition-colors group">
                        <td className="py-4 px-4 font-semibold text-foreground">
                          <div className="flex items-center gap-2">
                            {iface.name}
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Info className="w-3 h-3 text-muted-foreground cursor-help" />
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>Interfaz física del hardware principal</p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${iface.status === 'up' ? 'bg-accent shadow-[0_0_8px_rgba(74,201,228,0.5)]' : 'bg-destructive shadow-[0_0_8px_rgba(239,68,68,0.5)]'}`} />
                            <span className={iface.status === 'up' ? 'text-accent' : 'text-destructive'}>
                              {iface.status === 'up' ? 'ACTIVA' : 'INACTIVA'}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-4 font-mono text-muted-foreground">{iface.ip}</td>
                        <td className="py-4 px-4 text-muted-foreground uppercase text-[10px] tracking-widest">{iface.type}</td>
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
                    Vista de Configuración de Sistema
                  </CardTitle>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleRefreshConfig} 
                    disabled={isConfigRefreshing}
                    className="h-8 border-primary/20 hover:bg-primary/10"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 mr-2 ${isConfigRefreshing ? 'animate-spin' : ''}`} />
                    Actualizar
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="relative">
                  {isConfigRefreshing && (
                    <div className="absolute inset-0 bg-background/60 backdrop-blur-[1px] z-10 flex items-center justify-center">
                      <div className="flex flex-col items-center gap-2">
                        <RefreshCw className="w-8 h-8 text-primary animate-spin" />
                        <span className="text-xs font-medium text-primary uppercase tracking-widest">Sincronizando CLI...</span>
                      </div>
                    </div>
                  )}
                  <pre className="config-viewer p-6 text-xs overflow-auto max-h-[600px] font-code bg-background/50 text-foreground/90 leading-relaxed">
                    {MOCK_SHOW_RUN}
                  </pre>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="border-border bg-card/50">
                <CardHeader>
                  <CardTitle className="text-md font-semibold">Especificaciones Técnicas</CardTitle>
                  <CardDescription>Detalles del hardware operativo</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Modelo</span>
                    <span className="font-medium">FortiGate 50E</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Versión de Firmware</span>
                    <span className="font-medium">v7.2.1 build1244</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tiempo de Actividad</span>
                    <span className="font-medium">12d 4h 32m</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Número de Serie</span>
                    <span className="font-mono text-xs">FGT50E-XF12-8822</span>
                  </div>
                </CardContent>
              </Card>

              <div className="p-6 rounded-xl border border-dashed border-border bg-muted/20 text-center">
                <p className="text-xs text-muted-foreground">Utilice la pestaña "Configuración Activa" para auditar políticas de seguridad y reglas de NAT.</p>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Diálogo de Gestión de Dispositivo */}
      <Dialog open={isManageDialogOpen} onOpenChange={setIsManageDialogOpen}>
        <DialogContent className="sm:max-w-[425px] border-primary/20 bg-card">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <Settings className="w-6 h-6 text-primary" />
              Gestión Avanzada
            </DialogTitle>
            <DialogDescription className="text-sm">
              Acciones administrativas críticas para el nodo <strong>FortiGate-50E-Oficina</strong>.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-1 gap-3">
              <Button variant="outline" className="justify-start gap-4 h-14 border-border/50 hover:border-accent/50 hover:bg-accent/5" onClick={() => handleAdminAction("Reinicio de Hardware")}>
                <div className="p-2 bg-accent/10 rounded-lg">
                  <RotateCcw className="w-5 h-5 text-accent" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-bold">Reiniciar Sistema</div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-tighter">Ciclo de encendido completo</div>
                </div>
              </Button>
              
              <Button variant="outline" className="justify-start gap-4 h-14 border-border/50 hover:border-primary/50 hover:bg-primary/5" onClick={() => handleAdminAction("Guardado de Memoria Flash")}>
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Save className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-bold">Consolidar Cambios</div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-tighter">Guardar configuración en Flash</div>
                </div>
              </Button>
              
              <Button variant="outline" className="justify-start gap-4 h-14 border-border/50 hover:border-foreground/30 hover:bg-foreground/5" onClick={() => handleAdminAction("Prueba de Carga CPU")}>
                <div className="p-2 bg-foreground/10 rounded-lg">
                  <Cpu className="w-5 h-5 text-foreground" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-bold">Test de Diagnóstico</div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-tighter">Análisis de rendimiento CPU/RAM</div>
                </div>
              </Button>
              
              <div className="pt-4 mt-2 border-t border-border">
                <Button variant="destructive" className="w-full justify-start gap-4 h-14 shadow-lg shadow-destructive/10" onClick={() => handleAdminAction("Apagado de Emergencia")}>
                  <div className="p-2 bg-white/10 rounded-lg">
                    <PowerOff className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-bold">Apagar Dispositivo</div>
                    <div className="text-[10px] text-destructive-foreground/70 uppercase tracking-tighter">Cierre seguro de servicios</div>
                  </div>
                </Button>
              </div>
            </div>
          </div>
          <DialogFooter className="sm:justify-center">
            <DialogClose asChild>
              <Button type="button" variant="ghost" className="text-xs text-muted-foreground">Cancelar operación</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}