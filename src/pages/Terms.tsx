import { motion } from "motion/react";

export default function Terms() {
  return (
    <div className="min-h-screen bg-white pt-24 pb-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="prose prose-lg max-w-none"
        >
          <h1 className="text-5xl font-bold mb-10 uppercase tracking-tighter">TERMS & <span className="text-primary italic">CONDITIONS</span></h1>
          <p className="text-gray-500 text-sm mb-12">Last Updated: March 3, 2026</p>

          <section className="space-y-6 text-gray-600">
            <h2 className="text-2xl font-bold text-secondary">1. Acceptance of Terms</h2>
            <p>By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using this website's particular services, you shall be subject to any posted guidelines or rules applicable to such services.</p>

            <h2 className="text-2xl font-bold text-secondary">2. Use License</h2>
            <p>Permission is granted to temporarily download one copy of the materials (information or software) on Abhishek Tiwari Vlog's website for personal, non-commercial transitory viewing only.</p>
            <p>This is the grant of a license, not a transfer of title, and under this license you may not:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Modify or copy the materials;</li>
              <li>Use the materials for any commercial purpose, or for any public display (commercial or non-commercial);</li>
              <li>Attempt to decompile or reverse engineer any software contained on the website;</li>
              <li>Remove any copyright or other proprietary notations from the materials; or</li>
              <li>Transfer the materials to another person or "mirror" the materials on any other server.</li>
            </ul>

            <h2 className="text-2xl font-bold text-secondary">3. Disclaimer</h2>
            <p>The materials on Abhishek Tiwari Vlog's website are provided on an 'as is' basis. Abhishek Tiwari Vlog makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>

            <h2 className="text-2xl font-bold text-secondary">4. Limitations</h2>
            <p>In no event shall Abhishek Tiwari Vlog or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Abhishek Tiwari Vlog's website.</p>

            <h2 className="text-2xl font-bold text-secondary">5. Governing Law</h2>
            <p>Any claim relating to Abhishek Tiwari Vlog's website shall be governed by the laws of India without regard to its conflict of law provisions.</p>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
