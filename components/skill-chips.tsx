"use client";

import { motion } from "framer-motion";
import { Skill } from "@/data/profile";
import { cn } from "@/lib/utils";

interface SkillChipsProps {
  skills: Skill[];
}

const proficiencyColors = {
  expert: "bg-primary text-primary-foreground border-primary",
  advanced: "bg-primary/80 text-primary-foreground border-primary/80",
  intermediate: "bg-primary/60 text-primary-foreground border-primary/60",
  familiar: "bg-muted text-muted-foreground border-border",
};

export function SkillChips({ skills }: SkillChipsProps) {
  const categories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <div className="space-y-8">
      {categories.map((category, catIndex) => {
        const categorySkills = skills.filter((s) => s.category === category);
        return (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: catIndex * 0.1 }}
          >
            <h3 className="text-lg font-semibold mb-4 text-foreground">{category}</h3>
            <div className="flex flex-wrap gap-2">
              {categorySkills.map((skill, index) => {
                const proficiency = skill.proficiency || "familiar";
                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium border transition-all",
                      proficiencyColors[proficiency]
                    )}
                  >
                    {skill.name}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}