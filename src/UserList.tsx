import { useEffect, useState } from 'react';
import axios from 'axios';
import { User, Mail, Phone, Globe } from 'lucide-react';

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
  company: {
    name: string;
  };
}

function UserList() {
  const [listOfUser, setListOfUser] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        setListOfUser(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Erreur lors du chargement des utilisateurs:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-slate-300 border-t-slate-600 rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-slate-600 text-lg">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-800 mb-3">
            Liste des Utilisateurs
          </h1>
          <p className="text-slate-600 text-lg">
            {listOfUser.length} utilisateurs trouvés
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listOfUser.map((user) => (
            <div
              key={user.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-slate-200"
            >
              <div className="bg-gradient-to-r from-slate-600 to-slate-700 p-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-white rounded-full p-3">
                    <User className="w-6 h-6 text-slate-700" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-white">
                      {user.name}
                    </h2>
                    <p className="text-slate-200 text-sm">@{user.username}</p>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-slate-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-slate-700">Email</p>
                    <p className="text-sm text-slate-600 break-all">
                      {user.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-slate-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-slate-700">
                      Téléphone
                    </p>
                    <p className="text-sm text-slate-600">{user.phone}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Globe className="w-5 h-5 text-slate-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-slate-700">
                      Site Web
                    </p>
                    <p className="text-sm text-slate-600">{user.website}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <p className="text-xs font-medium text-slate-700 mb-2">
                    Entreprise
                  </p>
                  <p className="text-sm text-slate-600">{user.company.name}</p>
                </div>

                <div className="pt-2">
                  <p className="text-xs font-medium text-slate-700 mb-2">
                    Adresse
                  </p>
                  <p className="text-sm text-slate-600">
                    {user.address.street}, {user.address.suite}
                  </p>
                  <p className="text-sm text-slate-600">
                    {user.address.city} {user.address.zipcode}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default UserList;
