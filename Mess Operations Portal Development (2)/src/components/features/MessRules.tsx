import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { 
  Clock, 
  Users, 
  Utensils, 
  CreditCard, 
  Sparkles, 
  Shield,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';

export const MessRules: React.FC = () => {
  const rulesSections = [
    {
      id: 'timings',
      title: 'Timings',
      icon: Clock,
      color: 'bg-blue-50 text-blue-700 border-blue-200',
      rules: [
        { time: 'Breakfast', schedule: '7:30 AM – 9:30 AM' },
        { time: 'Lunch', schedule: '12:30 PM – 2:30 PM' },
        { time: 'Snacks', schedule: '5:00 PM – 6:30 PM' },
        { time: 'Dinner', schedule: '8:00 PM – 10:00 PM' }
      ],
      note: '⏰ No food will be served outside mess timings.'
    },
    {
      id: 'entry',
      title: 'Entry & Discipline',
      icon: Users,
      color: 'bg-green-50 text-green-700 border-green-200',
      rules: [
        'Only registered members are allowed in the mess.',
        'Members should carry their mess card/ID card.',
        'Maintain queue and discipline while taking food.',
        'Respect staff and fellow members.'
      ]
    },
    {
      id: 'food',
      title: 'Food & Service',
      icon: Utensils,
      color: 'bg-orange-50 text-orange-700 border-orange-200',
      rules: [
        'Food is for self-consumption only (not to be taken outside without permission).',
        'Wastage of food is strictly prohibited – take only as much as you can eat.',
        'Sharing plates or taking extra without informing staff is not allowed.',
        'Outside food/drinks are not allowed inside the mess.'
      ]
    },
    {
      id: 'payments',
      title: 'Payments & Membership',
      icon: CreditCard,
      color: 'bg-purple-50 text-purple-700 border-purple-200',
      rules: [
        'Mess charges must be paid in advance or as per schedule.',
        'Any pending dues may lead to suspension of services.',
        'Guests may be allowed with prior permission and extra charges.'
      ]
    },
    {
      id: 'cleanliness',
      title: 'Cleanliness & Hygiene',
      icon: Sparkles,
      color: 'bg-teal-50 text-teal-700 border-teal-200',
      rules: [
        'Members must return plates, glasses, and spoons to the counter after eating.',
        'Littering in the dining hall is not allowed.',
        'Maintain personal hygiene and wear proper attire in the mess.'
      ]
    },
    {
      id: 'conduct',
      title: 'General Conduct',
      icon: Shield,
      color: 'bg-red-50 text-red-700 border-red-200',
      rules: [
        'No shouting, fighting, or misbehavior inside the mess.',
        'Alcohol, smoking, or any intoxicants are strictly prohibited.',
        'Any damage to mess property must be compensated by the member.'
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Mess Rules & Regulations</h1>
        <p className="text-gray-600">
          These rules ensure discipline, hygiene, and fairness for everyone
        </p>
        <div className="flex items-center justify-center mt-4">
          <Badge className="bg-green-100 text-green-800 border-green-200 px-4 py-2">
            <CheckCircle className="w-4 h-4 mr-2" />
            Effective for all mess members
          </Badge>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {rulesSections.map((section) => {
          const Icon = section.icon;
          
          if (section.id === 'timings') {
            return (
              <Card key={section.id} className="border-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${section.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-3">
                    {section.rules.map((rule, index) => (
                      <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <span className="font-medium text-gray-900">{rule.time}</span>
                        <Badge variant="secondary" className="px-3 py-1">
                          {rule.schedule}
                        </Badge>
                      </div>
                    ))}
                  </div>
                  {section.note && (
                    <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                      <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                      <p className="text-amber-800 text-sm">{section.note}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          }

          return (
            <Card key={section.id} className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${section.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  {section.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {section.rules.map((rule, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700 text-sm leading-relaxed">{rule}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="border-2 border-green-200 bg-green-50">
        <CardContent className="p-6">
          <div className="text-center">
            <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-green-900 mb-2">
              ✅ Compliance Benefits
            </h3>
            <p className="text-green-800">
              Following these rules ensures discipline, hygiene, and fairness for everyone in our mess community.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};