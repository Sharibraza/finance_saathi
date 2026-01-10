import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star, MessageCircle, Search } from "lucide-react";

const consultants = [
  { id: 1, name: "Sharib Shaikh", specialization: "Investment Planning", rate: 4999, rating: 4.8, available: true, bio: "Expert in portfolio management and wealth building strategies with 8+ years experience" },
  { id: 2, name: "Girish Kesarkar", specialization: "Tax Planning", rate: 2500, rating: 4.9, available: true, bio: "Certified tax consultant specializing in personal and business tax optimization" },
  { id: 3, name: "Nikhil Kamath", specialization: "Stock-Market Expert", rate: 6000, rating: 4.7, available: false, bio: "Stock-Market expert guiding clients for buying/selling stocks" },
];

const Consultants = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Financial Consultants</h1>
        <p className="text-muted-foreground">Connect with expert financial advisors</p>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search by name or expertise..." className="pl-10" />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {consultants.map(consultant => (
          <Card key={consultant.id} className="border-0 shadow-md">
            <CardHeader>
              <div className="flex items-start gap-4">
                <Avatar className="h-14 w-14"><AvatarFallback className="bg-primary text-primary-foreground">{consultant.name.split(" ").map(n => n[0]).join("")}</AvatarFallback></Avatar>
                <div className="flex-1">
                  <CardTitle className="text-base">{consultant.name}</CardTitle>
                  <p className="text-sm text-primary">{consultant.specialization}</p>
                  <span className={`mt-1 inline-flex items-center gap-1 text-xs ${consultant.available ? "text-success" : "text-muted-foreground"}`}>
                    <span className={`h-2 w-2 rounded-full ${consultant.available ? "bg-success" : "bg-muted-foreground"}`} />
                    {consultant.available ? "Available Now" : "Unavailable"}
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">{consultant.bio}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">₹{consultant.rate.toLocaleString()}/hr</span>
                <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-warning text-warning" />{consultant.rating}</span>
              </div>
              <Button className="w-full gap-2" disabled={!consultant.available}><MessageCircle className="h-4 w-4" />Connect Now</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Consultants;
