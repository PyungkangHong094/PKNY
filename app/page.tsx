import { EnvelopeIntro } from "@/components/landing/EnvelopeIntro";
import { ButterflyIntro } from "@/components/landing/ButterflyIntro";
import { InvitationGreeting } from "@/components/invitation/InvitationGreeting";
import { InvitationGallery } from "@/components/invitation/InvitationGallery";
import { InvitationInfo } from "@/components/invitation/InvitationInfo";
import { InvitationLocation } from "@/components/invitation/InvitationLocation";
import { InvitationRSVP } from "@/components/invitation/InvitationRSVP";
import { InvitationMoneyGift } from "@/components/invitation/InvitationMoneyGift";
import { InvitationShare } from "@/components/invitation/InvitationShare";
import { InvitationFooter } from "@/components/invitation/InvitationFooter";

export default function Home() {
    return (
        <main className="min-h-screen bg-white selection:bg-pink-100">
            {/* 0. Envelope Intro Overlay */}
            <EnvelopeIntro />

            {/* 1. Intro & Hero (Combined) */}
            <ButterflyIntro />

            {/* 2. Greeting Words */}
            <InvitationGreeting />

            {/* 3. Photo Gallery */}
            <InvitationGallery />

            {/* 4. Wedding Details (Date/Venue) */}
            <InvitationInfo />

            {/* 5. Location (Map/Transport) */}
            <InvitationLocation />

            {/* 6. RSVP (Meal Check) */}
            <InvitationRSVP />

            {/* 7. Money Gift (Accounts) */}
            <InvitationMoneyGift />

            {/* 8. Share (Kakao) */}
            <InvitationShare />

            {/* 9. Footer (Closing) */}
            <InvitationFooter />
        </main>
    );
}
