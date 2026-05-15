import { useState, useEffect } from "react";
import { motion } from "motion/react";
import axios from "axios";

export default function About() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("/api/about/current");
        if (res.data._id) setData(res.data);
      } catch (err) {
        console.error("About fetch error", err);
      }
    };
    fetchData();
  }, []);

  return (
    <section id="about" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-brand-bg rounded-[40px] overflow-hidden shadow-2xl shadow-headline/5 group">
              <img 
                src={data?.profileImage || "https://scontent.fdac177-1.fna.fbcdn.net/v/t39.30808-6/493945176_4133284290326845_1735825811233782969_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=53a332&_nc_eui2=AeGuq67D5Povh_c4HcwFmeE6riR3W4NGsyauJHdbg0azJuylYZUesg5zVjlh4nRKztPhOUnBr-aR_fNctBeqIjzD&_nc_ohc=__KBz6ysqL0Q7kNvwGWUdnJ&_nc_oc=AdqzeL8-ddqSq8InKxT324Y01oCrewWQ5pgitnYh4tlWjaYs5fmw8T8Pr4J4vhUynn0&_nc_zt=23&_nc_ht=scontent.fdac177-1.fna&_nc_gid=bZjnvqOhWbW3x-rj8lfuGw&_nc_ss=7b2a8&oh=00_Af5tv3eBK8TmH6RtPSAnJiVnb8FkCIsgtpiW_8UBNrfTKQ&oe=6A08EFF6"} 
                alt="Joy Saha"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            {/* Experience Badge */}
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              className="absolute -bottom-10 -right-10 bg-primary text-white p-10 rounded-full shadow-xl shadow-primary/20 hidden lg:block"
            >
              <div className="text-center">
                <span className="block text-4xl font-bold">5+</span>
                <span className="text-[10px] uppercase font-bold tracking-widest leading-none">Years of<br />Experience</span>
              </div>
            </motion.div>
          </motion.div>

          <div className="flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-bold uppercase tracking-[0.3em] text-xs">The Story</span>
              <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mt-4 leading-tight">
                Crafting interfaces that <span className="italic font-normal text-primary">tell stories.</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-6 text-paragraph/70 text-lg leading-relaxed"
            >
              <p>
                {data?.description || "Hello, I'm Joy Saha, a multidisciplinary UI/UX Designer based in Asia. My journey began with a curiosity for how people interact with technology, which evolved into a passion for creating meaningful digital solutions."}
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-2 gap-10 pt-10 border-t border-headline/5"
            >
              <div>
                <span className="block text-3xl font-bold">120+</span>
                <span className="text-sm font-medium opacity-50 uppercase tracking-widest">Projects Done</span>
              </div>
              <div>
                <span className="block text-3xl font-bold">45+</span>
                <span className="text-sm font-medium opacity-50 uppercase tracking-widest">Global Clients</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
