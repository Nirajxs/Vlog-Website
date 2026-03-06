export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Top 5 Performance Upgrades for Your 4-Wheeler in 2024",
    excerpt: "Looking to squeeze more power out of your engine? Here are the top 5 modifications that actually work and won't break the bank.",
    content: `
      <p>Looking to squeeze more power out of your engine? Performance upgrades don't always have to cost a fortune. In 2024, the focus has shifted towards efficiency and smart tuning. Here are the top 5 modifications that actually work and won't break the bank.</p>
      
      <h3>1. High-Flow Air Filters</h3>
      <p>The simplest way to let your engine breathe is by replacing the restrictive factory air filter with a high-flow performance filter. This allows more oxygen into the combustion chamber, leading to better fuel burn and a noticeable increase in throttle response.</p>
      
      <h3>2. Performance Exhaust Systems</h3>
      <p>While a full system can be expensive, a cat-back exhaust or even a performance muffler can reduce backpressure. This helps the engine expel gases more efficiently, freeing up horsepower that was previously "choked" by the stock system.</p>
      
      <h3>3. ECU Remapping / Tuning Chips</h3>
      <p>Modern vehicles are controlled by computers. A professional ECU remap can optimize fuel-to-air ratios and ignition timing. For those on a budget, high-quality tuning chips can provide a similar, albeit less customized, boost in performance.</p>
      
      <h3>4. Upgraded Spark Plugs</h3>
      <p>Iridium or Platinum spark plugs provide a more consistent and powerful spark. This ensures complete combustion, which not only improves power but also helps in maintaining better fuel economy over time.</p>
      
      <h3>5. Lightweight Wheels</h3>
      <p>Reducing unsprung weight is one of the most effective ways to improve both acceleration and handling. Lightweight alloy wheels make it easier for the engine to rotate the wheels and for the suspension to react to road conditions.</p>
      
      <p>Before making any major modifications, always consult with a certified mechanic to ensure that the upgrades are compatible with your specific vehicle model and won't void your warranty.</p>
    `,
    author: "Abhishek Tiwari",
    date: "March 2, 2024",
    category: "Performance",
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    title: "Maintenance Tips: How to Keep Your 2-Wheeler Running Like New",
    excerpt: "Regular maintenance is key to longevity. We break down the essential checklist every rider should follow every 1000 kilometers.",
    content: `
      <p>Owning a motorcycle or scooter is a joy, but it comes with the responsibility of regular maintenance. To keep your 2-wheeler running like it just rolled out of the showroom, you need to be proactive. Here is the essential checklist every rider should follow.</p>
      
      <h3>1. Chain Lubrication and Tension</h3>
      <p>The drive chain is the heart of your bike's power delivery. Clean and lubricate it every 500-700 km. Ensure the tension is within the manufacturer's specified range—too tight and it snaps, too loose and it slips.</p>
      
      <h3>2. Tire Pressure and Tread</h3>
      <p>Check your tire pressure weekly. Under-inflated tires lead to poor handling and lower fuel efficiency, while over-inflated tires reduce grip. Also, keep an eye on the tread depth; if it's below 1.5mm, it's time for a change.</p>
      
      <h3>3. Oil Levels</h3>
      <p>Engine oil is the lifeblood of your machine. Check the level using the dipstick or sight glass before every long ride. If the oil looks dark and gritty, it's time for an oil and filter change.</p>
      
      <h3>4. Brake Inspection</h3>
      <p>Never compromise on safety. Check your brake pads for wear. If you hear a squealing sound or feel a loss in braking power, have them inspected immediately. Ensure the brake fluid level is topped up.</p>
      
      <h3>5. Battery Health</h3>
      <p>If your bike has been sitting idle, the battery might lose charge. Clean the terminals to prevent corrosion and ensure the connections are tight. A simple trickle charger can be a lifesaver for occasional riders.</p>
      
      <p>Consistent care not only ensures a smooth ride but also significantly increases the resale value of your vehicle. Happy riding!</p>
    `,
    author: "Abhishek Tiwari",
    date: "February 28, 2024",
    category: "Maintenance",
    image: "https://images.unsplash.com/photo-1558981403-c5f91cbba527?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    title: "The Ultimate Guide to Choosing the Right Engine Oil",
    excerpt: "Synthetic vs. Mineral? 10W-40 vs. 20W-50? We demystify the numbers and help you choose the best protection for your machine.",
    content: `
      <p>Walking into an auto parts store can be overwhelming with rows of oil bottles featuring cryptic numbers and labels. Choosing the right engine oil is crucial for your engine's health. Let's break down what you need to know.</p>
      
      <h3>Understanding Viscosity (The Numbers)</h3>
      <p>The numbers like 10W-40 represent the oil's viscosity. The first number (followed by 'W' for Winter) indicates the oil's flow at cold temperatures. The second number indicates the flow at operating temperatures. A lower first number means better cold starts, while a higher second number means better protection at high heat.</p>
      
      <h3>Mineral vs. Semi-Synthetic vs. Fully Synthetic</h3>
      <ul>
        <li><strong>Mineral Oil:</strong> Derived directly from crude oil. It's the cheapest but breaks down faster. Best for older engines or during the "break-in" period of a new engine.</li>
        <li><strong>Fully Synthetic:</strong> Chemically engineered for superior performance. It lasts longer, handles extreme temperatures better, and provides the best protection for modern, high-performance engines.</li>
        <li><strong>Semi-Synthetic:</strong> A blend of both. It offers a balance of performance and cost.</li>
      </ul>
      
      <h3>Check the API and JASO Ratings</h3>
      <p>Look for the API (American Petroleum Institute) rating on the bottle (e.g., SN, SP). For motorcycles with wet clutches, the JASO (Japanese Automotive Standards Organization) rating is vital—look for MA or MA2 to avoid clutch slippage.</p>
      
      <h3>Follow the Owner's Manual</h3>
      <p>The engineers who built your engine know best. Always prioritize the viscosity and type recommended in your vehicle's owner's manual. Using the wrong oil can lead to increased wear or even engine failure.</p>
      
      <p>Remember, regular oil changes are more important than the brand of oil you use. Keep it clean, keep it fresh!</p>
    `,
    author: "Abhishek Tiwari",
    date: "February 20, 2024",
    category: "Technical",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800"
  }
];
