import { useEffect, useState } from "react";
import { MapPin, Award, Heart, MessageSquare, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StatCard } from "@/components/StatCard";
import { RequestCard } from "@/components/RequestCard";
import { getCurrentUser, getRequests } from "@/lib/storage";
import type { HelpRequest, User } from "@/types";

const Profile = () => {
  const [user, setUser] = useState<User | null>(null);
  const [myRequests, setMyRequests] = useState<HelpRequest[]>([]);
  const [helping, setHelping] = useState<HelpRequest[]>([]);

  useEffect(() => {
    const u = getCurrentUser();
    setUser(u);
    if (u) {
      const all = getRequests();
      setMyRequests(all.filter((r) => r.authorId === u.id));
      setHelping(all.filter((r) => r.helpers.includes(u.id)));
    }
  }, []);

  if (!user) return null;

  const initials = user.name.split(" ").map((p) => p[0]).join("").toUpperCase().slice(0, 2);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="container-page py-8 flex-1">
        {/* Profile header */}
        <div className="rounded-2xl border border-border/60 bg-gradient-card p-6 md:p-8 shadow-elegant mb-8">
          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-primary text-2xl font-display font-bold text-primary-foreground shadow-glow shrink-0">
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="font-display text-2xl md:text-3xl font-bold">{user.name}</h1>
              <p className="text-muted-foreground text-sm mt-1">{user.email}</p>
              <div className="flex flex-wrap gap-3 mt-3 text-xs text-muted-foreground">
                {user.location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {user.location}
                  </span>
                )}
                <Badge variant="secondary" className="capitalize">{user.role.replace("-", " ")}</Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard icon={Award} label="Trust score" value={`${user.trustScore}%`} accent="primary" />
          <StatCard icon={Heart} label="Contributions" value={user.contributions} accent="accent" />
          <StatCard icon={MessageSquare} label="My requests" value={myRequests.length} accent="success" />
          <StatCard icon={Sparkles} label="Skills" value={user.skills.length} accent="warning" />
        </div>

        {/* Skills & interests */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="rounded-xl border border-border/60 bg-gradient-card p-5">
            <h3 className="font-display font-semibold mb-3">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {user.skills.length > 0 ? user.skills.map((s) => (
                <Badge key={s} className="bg-primary/15 text-primary-glow border-primary/30 border">{s}</Badge>
              )) : <p className="text-sm text-muted-foreground">No skills added yet.</p>}
            </div>
          </div>
          <div className="rounded-xl border border-border/60 bg-gradient-card p-5">
            <h3 className="font-display font-semibold mb-3">Interests</h3>
            <div className="flex flex-wrap gap-2">
              {user.interests.length > 0 ? user.interests.map((i) => (
                <Badge key={i} variant="secondary">{i}</Badge>
              )) : <p className="text-sm text-muted-foreground">No interests added yet.</p>}
            </div>
          </div>
        </div>

        {/* My requests */}
        <h2 className="font-display text-xl font-semibold mb-4">My requests</h2>
        {myRequests.length === 0 ? (
          <div className="rounded-xl border border-border/60 bg-gradient-card p-8 text-center mb-8">
            <p className="text-muted-foreground">You haven't posted any requests yet.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {myRequests.map((r) => <RequestCard key={r.id} req={r} />)}
          </div>
        )}

        {/* Helping */}
        <h2 className="font-display text-xl font-semibold mb-4">I'm helping</h2>
        {helping.length === 0 ? (
          <div className="rounded-xl border border-border/60 bg-gradient-card p-8 text-center">
            <p className="text-muted-foreground">You haven't joined any requests yet.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {helping.map((r) => <RequestCard key={r.id} req={r} />)}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Profile;
