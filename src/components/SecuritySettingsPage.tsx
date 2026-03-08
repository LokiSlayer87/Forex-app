
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Shield, Smartphone, Monitor, LogOut, FileText } from 'lucide-react';

interface LoginSession {
  id: string;
  device: string;
  location: string;
  lastActive: string;
  current: boolean;
}

const SecuritySettingsPage = () => {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [notifications, setNotifications] = useState({
    loginAlerts: true,
    securityUpdates: true,
    dataAccess: false
  });

  const loginSessions: LoginSession[] = [
    { id: '1', device: 'iPhone 13 - Safari', location: 'Paris, France', lastActive: 'Actif maintenant', current: true },
    { id: '2', device: 'MacBook Pro - Chrome', location: 'Paris, France', lastActive: 'Il y a 2 heures', current: false },
    { id: '3', device: 'Android - Firefox', location: 'Lyon, France', lastActive: 'Il y a 3 jours', current: false }
  ];

  const dataPermissions = [
    { name: 'Données de localisation', enabled: true, description: 'Pour les recommandations bancaires locales' },
    { name: 'Historique de navigation', enabled: false, description: 'Pour personnaliser votre expérience' },
    { name: 'Données de contact', enabled: true, description: 'Pour les notifications importantes' },
    { name: 'Préférences financières', enabled: true, description: 'Pour des conseils personnalisés' }
  ];

  const handleSignOutOtherSessions = () => {
    alert('Déconnexion de toutes les autres sessions effectuée');
  };

  const handleSignOutSession = (sessionId: string) => {
    alert('Session fermée avec succès');
  };

  const handleToggle2FA = () => {
    setTwoFactorEnabled(!twoFactorEnabled);
    alert(twoFactorEnabled ? 'Authentification à deux facteurs désactivée.' : 'Authentification à deux facteurs activée !');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary via-accent to-secondary">
      <div className="bg-card/80 backdrop-blur-md shadow-sm border-b border-border sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">🔐 Sécurité et Confidentialité</h1>
          <p className="text-muted-foreground">Gérez vos paramètres de sécurité et de confidentialité</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 pb-24">
        <Card className="bg-card/70 backdrop-blur-sm border-border mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" /> Authentification à Deux Facteurs (2FA)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium">Activer l'authentification à deux facteurs</h3>
                <p className="text-sm text-muted-foreground">Ajoutez une couche de sécurité supplémentaire à votre compte</p>
              </div>
              <Switch checked={twoFactorEnabled} onCheckedChange={handleToggle2FA} />
            </div>
            {twoFactorEnabled && (
              <div className="mt-4 p-3 bg-green-50 rounded-lg">
                <p className="text-sm text-green-700">✅ L'authentification à deux facteurs est active</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-card/70 backdrop-blur-sm border-border mb-6">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Sessions de Connexion</CardTitle>
            <Button variant="outline" size="sm" onClick={handleSignOutOtherSessions}>
              <LogOut className="h-4 w-4 mr-2" /> Déconnecter les Autres Sessions
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {loginSessions.map((session) => (
                <div key={session.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div className="flex items-center gap-3">
                    {session.device.includes('iPhone') || session.device.includes('Android') ? (
                      <Smartphone className="h-5 w-5 text-muted-foreground" />
                    ) : (
                      <Monitor className="h-5 w-5 text-muted-foreground" />
                    )}
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium">{session.device}</h4>
                        {session.current && <Badge variant="secondary">Actuel</Badge>}
                      </div>
                      <p className="text-sm text-muted-foreground">{session.location}</p>
                      <p className="text-xs text-muted-foreground">{session.lastActive}</p>
                    </div>
                  </div>
                  {!session.current && (
                    <Button variant="outline" size="sm" onClick={() => handleSignOutSession(session.id)}>
                      <LogOut className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/70 backdrop-blur-sm border-border mb-6">
          <CardHeader><CardTitle>Notifications de Sécurité</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Alertes de connexion</h4>
                  <p className="text-sm text-muted-foreground">Recevoir des alertes pour les nouvelles connexions</p>
                </div>
                <Switch checked={notifications.loginAlerts} onCheckedChange={(checked) => setNotifications({...notifications, loginAlerts: checked})} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Mises à jour de sécurité</h4>
                  <p className="text-sm text-muted-foreground">Notifications sur les nouvelles fonctionnalités de sécurité</p>
                </div>
                <Switch checked={notifications.securityUpdates} onCheckedChange={(checked) => setNotifications({...notifications, securityUpdates: checked})} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Accès aux données</h4>
                  <p className="text-sm text-muted-foreground">Alertes quand vos données sont consultées</p>
                </div>
                <Switch checked={notifications.dataAccess} onCheckedChange={(checked) => setNotifications({...notifications, dataAccess: checked})} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/70 backdrop-blur-sm border-border mb-6">
          <CardHeader><CardTitle>Permissions de Données</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-4">
              {dataPermissions.map((permission, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <h4 className="font-medium">{permission.name}</h4>
                    <p className="text-sm text-muted-foreground">{permission.description}</p>
                  </div>
                  <Switch defaultChecked={permission.enabled} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/70 backdrop-blur-sm border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-muted-foreground" />
                <div>
                  <h3 className="font-medium">Politique de Confidentialité</h3>
                  <p className="text-sm text-muted-foreground">Consultez notre politique de confidentialité mise à jour</p>
                </div>
              </div>
              <Button variant="outline">Lire la Politique</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SecuritySettingsPage;
