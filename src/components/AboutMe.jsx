"use client";
import React from "react";
import SectionTitle from "./SectionTitle";
import { Technologies } from "@/data/tech";
import Image from "next/image";
import Button from "./Button";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, fadeRight, stagger } from "@/utils/animations";

export default function AboutMe() {
  const quickStats = [
    { id: 1, value: "2+", label: "Years of Professional Experience" },
    { id: 2, value: "4+", label: "Projects Delivered" },
    { id: 3, value: "6+", label: "Core Tech Stacks" },
  ];

  const infoList = [
    {
      id: 1,
      title: "Expertise",
      description: "Frontend Development, Backend Development, API Development",
    },
    {
      id: 2,
      title: "Location",
      description: "Antipolo, Rizal, Philippines",
    },
    {
      id: 3,
      title: "Degree",
      description: "BS in Information Technology, University of Rizal System",
    },
    {
      id: 4,
      title: "Email",
      description: "jhonericaton@gmail.com",
    },
  ];

  return (
    <section id="about-me" className="px-6 md:px-10 lg:px-48 py-10">
      <SectionTitle title={"About "} subTitle={"Me"} />
      <div className="grid w-full gap-14 py-12 lg:gap-16 xl:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          className="flex flex-col items-start gap-5"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.h1 variants={fadeUp} className="text-main-color dark:text-title-color text-2xl font-bold md:text-3xl">
            Hi there!
          </motion.h1>
          <motion.p variants={fadeUp} className="text-main-color dark:text-title-color leading-7 md:leading-8">
            I am <span className="text-accent-color font-medium">Jhon Eric Aton</span>, a software developer with{" "}
            <span className="text-accent-color font-medium">2+ years of experience</span> building full-stack
            applications, from responsive user interfaces to reliable backend services and APIs.
          </motion.p>
          <motion.p variants={fadeUp} className="text-main-color dark:text-title-color leading-7 md:leading-8">
            I specialize in <span className="text-accent-color font-medium">full-stack development</span>, with a strong
            focus on creating clean, responsive, and user-friendly interfaces. I also work with{" "}
            <span className="text-accent-color font-medium">backend systems, RESTful APIs, and database design</span> to
            build applications that are scalable, maintainable, and reliable.
          </motion.p>
          <motion.div variants={fadeUp} className="grid w-full gap-3 sm:grid-cols-2">
            {infoList.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border duration-300 transition-all hover:border-accent-color/30 hover:shadow-md dark:hover:border-accent-color/30 border-main-color/15 bg-white/40 p-4 backdrop-blur-sm dark:border-title-color/20 dark:bg-white/5"
              >
                <h2 className="text-accent-color text-sm font-bold uppercase tracking-wide">{item.title}</h2>
                <p className="text-main-color dark:text-title-color mt-1 text-sm leading-6">{item.description}</p>
              </div>
            ))}
          </motion.div>
          <motion.div variants={fadeUp} className="grid w-full gap-3 pt-2 sm:grid-cols-3">
            {quickStats.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border duration-300 transition-all hover:border-accent-color/30 hover:shadow-md dark:hover:border-accent-color/30 border-main-color/15 bg-white/40 p-4 backdrop-blur-sm dark:border-title-color/20 dark:bg-white/5"
              >
                <h2 className="text-accent-color text-xl font-bold md:text-2xl">{item.value}</h2>
                <p className="text-main-color dark:text-title-color text-sm leading-6">{item.label}</p>
              </div>
            ))}
          </motion.div>
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-6 pt-2">
            <Link target="_blank" rel="noopener noreferrer" href={"/JHON_ERIC_ATON.pdf"}>
              <Button btnText={"Download CV"} />
            </Link>
            <Link href={"#works"}>
              <Button btnText={"See My Work"} />
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="space-y-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeRight}
        >
          <div className="rounded-2xl border duration-300 transition-all hover:border-accent-color/30 hover:shadow-md dark:hover:border-accent-color/30 border-main-color/15 bg-white/45 p-6 shadow-sm backdrop-blur-sm dark:border-title-color/20 dark:bg-white/5">
            <h1 className="text-main-color dark:text-title-color text-lg font-bold md:text-xl">
              <span className="text-accent-color">What I focus</span> on today
            </h1>
            <p className="text-main-color dark:text-title-color mt-3 text-sm leading-7 md:text-base">
              Developing full-stack applications with clean frontend interfaces, reliable backend logic, RESTful API
              design, and well-structured database schemas — while continuously improving performance, accessibility,
              and maintainability across every project I ship.
            </p>
          </div>

          <div>
            <h1 className="text-main-color dark:text-title-color text-lg font-bold">
              <span className="text-accent-color">Technologies</span> I leverage
            </h1>
            <div className="mt-6 grid grid-cols-3 gap-5 sm:grid-cols-4 md:grid-cols-5 xl:grid-cols-4">
              {Technologies.map((tech) => (
                <div
                  className="flex min-h-[96px] flex-col items-center transition-all duration-300 justify-center gap-2 rounded-xl border border-main-color/10  bg-white/35 p-3 text-center hover:border-accent-color/30 hover:shadow-md dark:hover:border-accent-color/30 dark:border-title-color/15 dark:bg-white/5"
                  key={tech.id}
                >
                  <Image src={tech.icon} alt={tech.alt} width={36} height={36} className="h-9 w-9 object-contain" />
                  <h2 className="text-main-color dark:text-title-color text-xs leading-5">{tech.lang}</h2>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
