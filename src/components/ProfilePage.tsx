
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Camera, Edit2, Save, X, Trash2, Home, TrendingUp, History, Calendar, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProfilePage = () => {
  const [isEditing, setIsEditing] = useState({
    personal: false,
    password: false
  });
  
  const [profile, setProfile] = useState({
    name: 'Jean Dupont',
    email: 'jean.dupont@email.com',
    phone: '+33 6 12 34 56 78',
    avatar: '/placeholder.svg'
  });

  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: ''
  });

  const handleSavePersonal = () => {
    setIsEditing({...isEditing, personal: false});
    // Here you would typically save to a backend
    console.log('Profile updated:', profile);
  };

  const handleSavePassword = () => {
    if (passwords.new !== passwords.confirm) {
      alert('Les mots de passe ne correspondent pas');
      return;
    }
    setIsEditing({...isEditing, password: false});
    setPasswords({ current: '', new: '', confirm: '' });
    // Here you would typically update password via backend
    console.log('Password updated');
    alert('Mot de passe mis à jour avec succès');
  };

  const handleDeleteAccount = () => {
    const confirmed = window.confirm('Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.');
    if (confirmed) {
      console.log('Account deletion requested');
      alert('Demande de suppression de compte soumise');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md shadow-sm border-b border-white/20 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            👤 Mon Profil
          </h1>
          <p className="text-gray-600">
            Gérez vos informations personnelles et paramètres de compte
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 pb-24">
        {/* Profile Photo Section */}
        <Card className="bg-white/70 backdrop-blur-sm border-gray-200 mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col items-center space-y-4">
              <div className="relative">
                <Avatar className="h-24 w-24">
                  <AvatarImage src={profile.avatar} alt={profile.name} />
                  <AvatarFallback className="text-2xl">
                    {profile.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <Button
                  size="sm"
                  className="absolute -bottom-2 -right-2 rounded-full h-8 w-8 p-0"
                  onClick={() => console.log('Change photo')}
                >
                  <Camera className="h-4 w-4" />
                </Button>
              </div>
              <div className="text-center">
                <h2 className="text-xl font-semibold">{profile.name}</h2>
                <p className="text-gray-600">{profile.email}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card className="bg-white/70 backdrop-blur-sm border-gray-200 mb-6">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Informations Personnelles</CardTitle>
            {!isEditing.personal ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing({...isEditing, personal: true})}
              >
                <Edit2 className="h-4 w-4 mr-2" />
                Modifier
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsEditing({...isEditing, personal: false})}
                >
                  <X className="h-4 w-4 mr-2" />
                  Annuler
                </Button>
                <Button
                  size="sm"
                  onClick={handleSavePersonal}
                >
                  <Save className="h-4 w-4 mr-2" />
                  Sauvegarder
                </Button>
              </div>
            )}
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Nom complet</Label>
                <Input
                  id="name"
                  value={profile.name}
                  onChange={(e) => setProfile({...profile, name: e.target.value})}
                  disabled={!isEditing.personal}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({...profile, email: e.target.value})}
                  disabled={!isEditing.personal}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="phone">Téléphone</Label>
                <Input
                  id="phone"
                  value={profile.phone}
                  onChange={(e) => setProfile({...profile, phone: e.target.value})}
                  disabled={!isEditing.personal}
                  className="mt-1"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Change Password */}
        <Card className="bg-white/70 backdrop-blur-sm border-gray-200 mb-6">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Changer le Mot de Passe</CardTitle>
            {!isEditing.password ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing({...isEditing, password: true})}
              >
                <Edit2 className="h-4 w-4 mr-2" />
                Modifier
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsEditing({...isEditing, password: false})}
                >
                  <X className="h-4 w-4 mr-2" />
                  Annuler
                </Button>
                <Button
                  size="sm"
                  onClick={handleSavePassword}
                >
                  <Save className="h-4 w-4 mr-2" />
                  Sauvegarder
                </Button>
              </div>
            )}
          </CardHeader>
          <CardContent>
            {isEditing.password ? (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="current-password">Mot de passe actuel</Label>
                  <Input
                    id="current-password"
                    type="password"
                    value={passwords.current}
                    onChange={(e) => setPasswords({...passwords, current: e.target.value})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="new-password">Nouveau mot de passe</Label>
                  <Input
                    id="new-password"
                    type="password"
                    value={passwords.new}
                    onChange={(e) => setPasswords({...passwords, new: e.target.value})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="confirm-password">Confirmer le nouveau mot de passe</Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    value={passwords.confirm}
                    onChange={(e) => setPasswords({...passwords, confirm: e.target.value})}
                    className="mt-1"
                  />
                </div>
              </div>
            ) : (
              <p className="text-gray-600">
                Cliquez sur "Modifier" pour changer votre mot de passe
              </p>
            )}
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="bg-red-50/70 backdrop-blur-sm border-red-200">
          <CardHeader>
            <CardTitle className="text-red-700">Zone de Danger</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-red-700">Supprimer le Compte</h3>
                <p className="text-sm text-red-600">
                  Cette action est irréversible et supprimera toutes vos données.
                </p>
              </div>
              <Button
                variant="destructive"
                onClick={handleDeleteAccount}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Supprimer le Compte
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

export default ProfilePage;
