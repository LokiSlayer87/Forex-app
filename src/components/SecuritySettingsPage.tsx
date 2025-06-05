
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Shield, Smartphone, Monitor, LogOut, FileText, Home, TrendingUp, History, Calendar, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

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
    {
      id: '1',
      device: 'iPhone 13 - Safari',
      location: 'Paris, France',
      lastActive: 'Actif maintenant',
      current: true
    },
    {
      id: '2',
      device: 'MacBook Pro - Chrome',
      location: 'Paris, France',
      lastActive: 'Il y a 2 heures',
      current: false
    },
    {
      id: '3',
      device: 'Android - Firefox',
      location: 'Lyon, France',
      lastActive: 'Il y a 3 jours',
      current: false
    }
  ];

  const dataPermissions = [
    { name: 'Données de localisation', enabled: true, description: 'Pour les recommandations bancaires locales' },
    { name: 'Historique de navigation', enabled: false, description: 'Pour personnaliser votre expérience' },
    { name: 'Données de contact', enabled: true, description: 'Pour les notifications importantes' },
    { name: 'Préférences financières', enabled: true, description: 'Pour des conseils personnalisés' }
  ];

  const handleSignOutOtherSessions = () => {
    console.log('Signing out of other sessions');
    alert('Déconnexion de toutes les autres sessions effectuée');
  };

  const handleSignOutSession = (sessionId: string) => {
    console.log('Signing out session:', sessionId);
    alert('Session fermée avec succès');
  };

  const handleToggle2FA = () => {
    setTwoFactorEnabled(!twoFactorEnabled);
    if (!twoFactorEnabled) {
      alert('Authentification à deux facteurs activée ! Configurez votre application d\'authentification.');
    } else {
      alert('Authentification à deux facteurs désactivée.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md shadow-sm border-b border-white/20 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            🔐 Sécurité et Confidentialité
          </h1>
          <p className="text-gray-600">
            Gérez vos paramètres de sécurité et de confidentialité
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 pb-24">
        {/* Two-Factor Authentication */}
        <Card className="bg-white/70 backdrop-blur-sm border-gray-200 mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Authentification à Deux Facteurs (2FA)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium">Activer l'authentification à deux facteurs</h3>
                <p className="text-sm text-gray-600">
                  Ajoutez une couche de sécurité supplémentaire à votre compte
                </p>
              </div>
              <Switch
                checked={twoFactorEnabled}
                onCheckedChange={handleToggle2FA}
              />
            </div>
            {twoFactorEnabled && (
              <div className="mt-4 p-3 bg-green-50 rounded-lg">
                <p className="text-sm text-green-700">
                  ✅ L'authentification à deux facteurs est active
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Login Sessions */}
        <Card className="bg-white/70 backdrop-blur-sm border-gray-200 mb-6">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Sessions de Connexion</CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={handleSignOutOtherSessions}
            >
              <LogOut className="h-4 w-4 mr-2" />
              Déconnecter les Autres Sessions
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {loginSessions.map((session) => (
                <div key={session.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    {session.device.includes('iPhone') || session.device.includes('Android') ? (
                      <Smartphone className="h-5 w-5 text-gray-500" />
                    ) : (
                      <Monitor className="h-5 w-5 text-gray-500" />
                    )}
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium">{session.device}</h4>
                        {session.current && <Badge variant="secondary">Actuel</Badge>}
                      </div>
                      <p className="text-sm text-gray-600">{session.location}</p>
                      <p className="text-xs text-gray-500">{session.lastActive}</p>
                    </div>
                  </div>
                  {!session.current && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleSignOutSession(session.id)}
                    >
                      <LogOut className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Security Notifications */}
        <Card className="bg-white/70 backdrop-blur-sm border-gray-200 mb-6">
          <CardHeader>
            <CardTitle>Notifications de Sécurité</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Alertes de connexion</h4>
                  <p className="text-sm text-gray-600">Recevoir des alertes pour les nouvelles connexions</p>
                </div>
                <Switch
                  checked={notifications.loginAlerts}
                  onCheckedChange={(checked) => setNotifications({...notifications, loginAlerts: checked})}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Mises à jour de sécurité</h4>
                  <p className="text-sm text-gray-600">Notifications sur les nouvelles fonctionnalités de sécurité</p>
                </div>
                <Switch
                  checked={notifications.securityUpdates}
                  onCheckedChange={(checked) => setNotifications({...notifications, securityUpdates: checked})}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Accès aux données</h4>
                  <p className="text-sm text-gray-600">Alertes quand vos données sont consultées</p>
                </div>
                <Switch
                  checked={notifications.dataAccess}
                  onCheckedChange={(checked) => setNotifications({...notifications, dataAccess: checked})}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Data Permissions */}
        <Card className="bg-white/70 backdrop-blur-sm border-gray-200 mb-6">
          <CardHeader>
            <CardTitle>Permissions de Données</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {dataPermissions.map((permission, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium">{permission.name}</h4>
                    <p className="text-sm text-gray-600">{permission.description}</p>
                  </div>
                  <Switch defaultChecked={permission.enabled} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Privacy Policy */}
        <Card className="bg-white/70 backdrop-blur-sm border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-gray-500" />
                <div>
                  <h3 className="font-medium">Politique de Confidentialité</h3>
                  <p className="text-sm text-gray-600">
                    Consultez notre politique de confidentialité mise à jour
                  </p>
                </div>
              </div>
              <Button variant="outline">
                Lire la Politique
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-gray-200 px-4 py-2">
        <div className="flex justify-around items-center max-w-md mx-auto">
          <Link to="/home" className="flex flex-col items-center gap-1 p-2 text-gray-600 hover:text-blue-600 transition-colors">
            <Home className="h-5 w-5" />
            <span className="text-xs">Home</span>
          </Link>
          <Link to="/dashboard" className="flex flex-col items-center gap-1 p-2 text-gray-600 hover:text-blue-600 transition-colors">
            <TrendingUp className="h-5 w-5" />
            <span className="text-xs">Forecast</span>
          </Link>
          <Link to="/dashboard" className="flex flex-col items-center gap-1 p-2 text-gray-600 hover:text-blue-600 transition-colors">
            <History className="h-5 w-5" />
            <span className="text-xs">History</span>
          </Link>
          <Link to="/tuition-scheduler" className="flex flex-col items-center gap-1 p-2 text-gray-600 hover:text-blue-600 transition-colors">
            <Calendar className="h-5 w-5" />
            <span className="text-xs">Scheduler</span>
          </Link>
          <Link to="/dashboard" className="flex flex-col items-center gap-1 p-2 text-gray-600 hover:text-blue-600 transition-colors">
            <Settings className="h-5 w-5" />
            <span className="text-xs">Settings</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SecuritySettingsPage;
