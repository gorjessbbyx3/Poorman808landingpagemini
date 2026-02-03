import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Switch, Route } from "wouter";
import Home from "@/pages/Home";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsOfService from "@/pages/TermsOfService";
import CookieConsent from "@/components/CookieConsent";

// Location Pages
import EwaBeach from "@/pages/locations/EwaBeach";
import Kunia from "@/pages/locations/Kunia";
import Waikele from "@/pages/locations/Waikele";
import Waianae from "@/pages/locations/Waianae";
import KoOlina from "@/pages/locations/KoOlina";
import Nanakuli from "@/pages/locations/Nanakuli";
import PearlCity from "@/pages/locations/PearlCity";
import Kapolei from "@/pages/locations/Kapolei";
import Waipahu from "@/pages/locations/Waipahu";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/privacy" component={PrivacyPolicy} />
          <Route path="/terms" component={TermsOfService} />

          {/* Location Pages */}
          <Route path="/towing-ewa-beach" component={EwaBeach} />
          <Route path="/towing-kunia" component={Kunia} />
          <Route path="/towing-waikele" component={Waikele} />
          <Route path="/towing-waianae" component={Waianae} />
          <Route path="/towing-ko-olina" component={KoOlina} />
          <Route path="/towing-nanakuli" component={Nanakuli} />
          <Route path="/towing-pearl-city" component={PearlCity} />
          <Route path="/towing-kapolei" component={Kapolei} />
          <Route path="/towing-waipahu" component={Waipahu} />

          <Route component={Home} />
        </Switch>
        <CookieConsent />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
