
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Camera, Edit2, Save, X, Trash2 } from 'lucide-react';

const ProfilePage = () => {
  const [isEditing, setIsEditing] = useState({ personal: false, password: false });
  
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+1 555 123 4567',
    avatar: '/placeholder.svg'
  });

  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });

  const handleSavePersonal = () => {
    setIsEditing({...isEditing, personal: false});
    console.log('Profile updated:', profile);
  };

  const handleSavePassword = () => {
    if (passwords.new !== passwords.confirm) {
      alert('Passwords do not match');
      return;
    }
    setIsEditing({...isEditing, password: false});
    setPasswords({ current: '', new: '', confirm: '' });
    console.log('Password updated');
    alert('Password updated successfully');
  };

  const handleDeleteAccount = () => {
    const confirmed = window.confirm('Are you sure you want to delete your account? This action is irreversible.');
    if (confirmed) {
      console.log('Account deletion requested');
      alert('Account deletion request submitted');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary via-accent to-secondary">
      {/* Header */}
      <div className="bg-card/80 backdrop-blur-md shadow-sm border-b border-border sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">👤 My Profile</h1>
          <p className="text-muted-foreground">Manage your personal information and account settings</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 pb-24">
        {/* Profile Photo */}
        <Card className="bg-card/70 backdrop-blur-sm border-border mb-6">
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
                <p className="text-muted-foreground">{profile.email}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card className="bg-card/70 backdrop-blur-sm border-border mb-6">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Personal Information</CardTitle>
            {!isEditing.personal ? (
              <Button variant="outline" size="sm" onClick={() => setIsEditing({...isEditing, personal: true})}>
                <Edit2 className="h-4 w-4 mr-2" /> Edit
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => setIsEditing({...isEditing, personal: false})}>
                  <X className="h-4 w-4 mr-2" /> Cancel
                </Button>
                <Button size="sm" onClick={handleSavePersonal}>
                  <Save className="h-4 w-4 mr-2" /> Save
                </Button>
              </div>
            )}
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" value={profile.name} onChange={(e) => setProfile({...profile, name: e.target.value})} disabled={!isEditing.personal} className="mt-1" />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={profile.email} onChange={(e) => setProfile({...profile, email: e.target.value})} disabled={!isEditing.personal} className="mt-1" />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" value={profile.phone} onChange={(e) => setProfile({...profile, phone: e.target.value})} disabled={!isEditing.personal} className="mt-1" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Change Password */}
        <Card className="bg-card/70 backdrop-blur-sm border-border mb-6">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Change Password</CardTitle>
            {!isEditing.password ? (
              <Button variant="outline" size="sm" onClick={() => setIsEditing({...isEditing, password: true})}>
                <Edit2 className="h-4 w-4 mr-2" /> Edit
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => setIsEditing({...isEditing, password: false})}>
                  <X className="h-4 w-4 mr-2" /> Cancel
                </Button>
                <Button size="sm" onClick={handleSavePassword}>
                  <Save className="h-4 w-4 mr-2" /> Save
                </Button>
              </div>
            )}
          </CardHeader>
          <CardContent>
            {isEditing.password ? (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="current-password">Current Password</Label>
                  <Input id="current-password" type="password" value={passwords.current} onChange={(e) => setPasswords({...passwords, current: e.target.value})} className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="new-password">New Password</Label>
                  <Input id="new-password" type="password" value={passwords.new} onChange={(e) => setPasswords({...passwords, new: e.target.value})} className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="confirm-password">Confirm New Password</Label>
                  <Input id="confirm-password" type="password" value={passwords.confirm} onChange={(e) => setPasswords({...passwords, confirm: e.target.value})} className="mt-1" />
                </div>
              </div>
            ) : (
              <p className="text-muted-foreground">Click "Edit" to change your password</p>
            )}
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="bg-destructive/5 backdrop-blur-sm border-destructive/20">
          <CardHeader>
            <CardTitle className="text-destructive">Danger Zone</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-destructive">Delete Account</h3>
                <p className="text-sm text-destructive/80">This action is irreversible and will delete all your data.</p>
              </div>
              <Button variant="destructive" onClick={handleDeleteAccount}>
                <Trash2 className="h-4 w-4 mr-2" /> Delete Account
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ProfilePage;
