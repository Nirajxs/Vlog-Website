import { motion } from "motion/react";

export default function Disclaimer() {
  return (
    <div className="min-h-screen bg-white pt-24 pb-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="prose prose-lg max-w-none"
        >
          <h1 className="text-5xl font-bold mb-10 uppercase tracking-tighter">DISCLAIMER</h1>
          <p className="text-gray-500 text-sm mb-12">Last Updated: March 3, 2026</p>

          <section className="space-y-6 text-gray-600">
            <h2 className="text-2xl font-bold text-secondary">1. General Information</h2>
            <p>The information provided by Abhishek Tiwari Vlog ("we," "us," or "our") on this website is for general informational purposes only. All information on the site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the site.</p>

            <h2 className="text-2xl font-bold text-secondary">2. External Links Disclaimer</h2>
            <p>The site may contain (or you may be sent through the site) links to other websites or content belonging to or originating from third parties or links to websites and features in banners or other advertising. Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, availability, or completeness by us.</p>

            <h2 className="text-2xl font-bold text-secondary">3. Professional Disclaimer</h2>
            <p>The site cannot and does not contain automobile advice. The automobile information is provided for general informational and educational purposes only and is not a substitute for professional advice. Accordingly, before taking any actions based upon such information, we encourage you to consult with the appropriate professionals. We do not provide any kind of automobile advice. THE USE OR RELIANCE OF ANY INFORMATION CONTAINED ON THE SITE IS SOLELY AT YOUR OWN RISK.</p>

            <h2 className="text-2xl font-bold text-secondary">4. Affiliate Disclaimer</h2>
            <p>The site may contain links to affiliate websites, and we receive an affiliate commission for any purchases made by you on the affiliate website using such links.</p>

            <h2 className="text-2xl font-bold text-secondary">5. Errors and Omissions Disclaimer</h2>
            <p>While we have made every attempt to ensure that the information contained in this site has been obtained from reliable sources, Abhishek Tiwari Vlog is not responsible for any errors or omissions or for the results obtained from the use of this information.</p>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
