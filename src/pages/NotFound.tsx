import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";
import Layout from "@/components/layout/Layout";

const NotFound = () => {
  return (
    <Layout>
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center px-4">
          <div className="text-8xl font-heading font-bold text-primary mb-4">404</div>
          <h1 className="text-2xl font-heading font-bold mb-4">Page non trouvée</h1>
          <p className="text-muted-foreground mb-8">La page que vous recherchez n'existe pas.</p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary-dark">
            <Link to="/"><Home className="w-4 h-4 mr-2" />Retour à l'accueil</Link>
          </Button>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;
