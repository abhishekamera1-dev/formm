import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

interface User {
  id?: string;
  name: string;
  email: string;
  linkedin: string;
  skills: string[];
}

interface UserCardProps {
  user: User;
}

export function UserCard({ user }: UserCardProps) {
  return (
    <Card>
      <CardContent className="p-0">
        <div className="grid grid-cols-2 gap-0">
          {/* Left Card */}
          <div className="p-6 border-r">
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="mt-1">{user.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="mt-1 break-all">{user.email}</p>
              </div>
            </div>
          </div>

          {/* Right Card */}
          <div className="p-6">
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">LinkedIn</p>
                <a 
                  href={user.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 text-blue-600 hover:underline break-all block"
                >
                  {user.linkedin}
                </a>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-2">Skills</p>
                <div className="flex flex-wrap gap-2">
                  {user.skills.map((skill, index) => (
                    <Badge key={index} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
