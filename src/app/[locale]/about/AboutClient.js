"use client"

import { getUrl } from '@/lib/utils'
import { useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Award,
  Shield,
  Palette,
  Heart,
  Users,
  Sparkles,
  Cpu,
  Search,
  Cog,
  Construction,
  Wrench,
  CheckCircle,
  Phone,
  Mail
} from "lucide-react"
import { api } from "@/lib/api"
import "./About.css"

const iconMap = {
  Shield,
  Palette,
  Heart,
  Users,
  Sparkles,
  Award,
  Cpu,
  Search,
  Cog,
  Construction,
  Wrench
}

const useAnimateOnScroll = (options = { threshold: 0.15, rootMargin: "0px 0px -80px 0px" }) => {
  const [isVisible, setIsVisible] = useState(true)
  const ref = useRef(null)

  return [ref, isVisible]
}

const SectionWrapper = ({ id, children }) => {
  const [ref, isVisible] = useAnimateOnScroll()
  return (
    <section ref={ref} id={id} className={`about-section ${isVisible ? "is-visible" : ""}`}>
      {children}
    </section>
  )
}

const StatCard = ({ stat, isVisible }) => (
  <div className={`about-stat ${isVisible ? "is-visible" : ""}`}>
    <span className="about-stat-number">{stat.value}+</span>
    <span className="about-stat-label">{stat.label}</span>
  </div>
)

const TimelineItem = ({ milestone, index, locale }) => {
  const [ref, isVisible] = useAnimateOnScroll({ threshold: 0.2 })

  const link = milestone.target_link
  const localizedLink = link && link.startsWith("/") ? getUrl(locale, link) : link

  const CardContent = (
    <>
      <div className="timeline-image">
        <Image
          src={milestone.image_url || "/about/timeline-placeholder.png"}
          alt={milestone.title}
          width={520}
          height={360}
        />
      </div>
      <div className="timeline-content">
        <h3>{milestone.title}</h3>
        <p>{milestone.description}</p>
      </div>
    </>
  )

  return (
    <div ref={ref} className={`timeline-item ${isVisible ? "is-visible" : ""}`} style={{ "--delay": `${index * 0.08}s` }}>
      {localizedLink ? (
        link.startsWith("/") ? (
          <Link href={localizedLink} className="timeline-card">
            {CardContent}
          </Link>
        ) : (
          <a href={localizedLink} target="_blank" rel="noopener noreferrer" className="timeline-card">
            {CardContent}
          </a>
        )
      ) : (
        <div className="timeline-card">{CardContent}</div>
      )}
    </div>
  )
}

const TimelineSectionContent = ({ locale }) => {
  const [timelineItems, setTimelineItems] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchTimeline = async () => {
      try {
        const items = await api.getTimelineItems()
        setTimelineItems(items)
      } catch (error) {
        console.error("Failed to load timeline items:", error)
        setTimelineItems([])
      } finally {
        setIsLoading(false)
      }
    }
    fetchTimeline()
  }, [])

  if (isLoading) {
    return <div className="timeline-skeleton"></div>
  }

  return (
    <div className="timeline-grid">
      {timelineItems.map((item, index) => (
        <TimelineItem key={item.id} milestone={item} index={index} locale={locale} />
      ))}
    </div>
  )
}

export default function AboutClient({ data, locale }) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [heroRef, heroVisible] = useAnimateOnScroll({ threshold: 0.3 })

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 150)
    return () => clearTimeout(timer)
  }, [])

  const galleryImages = useMemo(
    () => [
      { src: "/laser-tag-mega-arena.webp", alt: locale === "fa" ? "نمای داخلی مجموعه لیزرتگ" : "Laser tag arena interior" },
      { src: "/laser_tag_equipment_news.webp", alt: locale === "fa" ? "تجهیزات لیزرتگ حرفه‌ای" : "Laser tag equipment" },
      { src: "/escaperoom_lobby.webp", alt: locale === "fa" ? "طراحی دکور و نورپردازی" : "Set design and lighting" },
      { src: "/escaperoom_hero.webp", alt: locale === "fa" ? "اتاق فرار و سناریو" : "Escape room scenario" },
      { src: "/setup-cost-plan.webp", alt: locale === "fa" ? "نقشه مسیر بازی" : "Game flow map" },
      { src: "/group-games-hero.webp", alt: locale === "fa" ? "تجربه گروهی" : "Team experience" }
    ],
    [locale]
  )

  const heroImages = {
    main: "/modern-park-guide.webp",
    device: "/laser-tag-equipment-2026.webp",
    team: "/laser_tag_players.webp"
  }

  const featureList = Array.isArray(data.features) ? data.features : []
  const valuesList = Array.isArray(data.valuesData) ? data.valuesData : []
  const missionPoints = Array.isArray(data.mission?.points) ? data.mission.points : []
  const processSteps = Array.isArray(data.process?.steps) ? data.process.steps : []
  const stats = Array.isArray(data.statData) ? data.statData : []
  const teamMembers = Array.isArray(data.team?.members) ? data.team.members : []

  return (
    <div className={`about-page ${isLoaded ? "loaded" : ""}`}>
      <div className="about-background" aria-hidden="true"></div>

      <div className="about-container">
        <section ref={heroRef} className={`about-hero ${heroVisible ? "is-visible" : ""}`}>
          <div className="about-hero-grid">
            <div className="about-hero-copy">
              <span className="about-badge">
                <Award size={18} />
                {data.hero?.badge}
              </span>
              <h1 className="about-hero-title">{data.hero?.title}</h1>
              <p className="about-hero-subtitle">{data.hero?.subtitle}</p>
              <div className="about-hero-actions">
                <Link href={getUrl(locale, `/products`)} className="about-btn about-btn-primary">
                  {locale === "fa" ? "مشاهده محصولات" : "View Products"}
                </Link>
                <Link href={getUrl(locale, `/contact`)} className="about-btn about-btn-ghost">
                  {locale === "fa" ? "درخواست مشاوره" : "Request Consultation"}
                </Link>
              </div>
              <div className="about-stats">
                {stats.map((stat, index) => (
                  <StatCard key={index} stat={stat} isVisible={heroVisible} />
                ))}
              </div>
            </div>

            <div className="about-hero-media">
              <div className="hero-media-card hero-media-main">
                <Image src={heroImages.main} alt={locale === "fa" ? "نمای مجموعه" : "Hero view"} width={520} height={520} />
              </div>
              <div className="hero-media-card hero-media-device">
                <Image src={heroImages.device} alt={locale === "fa" ? "تجهیزات لیزرتگ" : "Laser tag device"} width={320} height={320} />
              </div>
              <div className="hero-media-card hero-media-team">
                <Image src={heroImages.team} alt={locale === "fa" ? "تجربه تیمی" : "Team experience"} width={320} height={320} />
              </div>
            </div>
          </div>
        </section>

        <SectionWrapper id="vision">
          <div className="section-header">
            <span className="section-kicker">{locale === "fa" ? "چشم‌انداز" : "Vision"}</span>
            <h2>{data.vision?.title}</h2>
            <p>{data.vision?.subtitle}</p>
          </div>
          <div className="story-grid">
            <div className="story-card">
              <h3>{locale === "fa" ? "نگاه ما به آینده" : "Our Future Lens"}</h3>
              <p>{data.vision?.content}</p>
            </div>
            <div className="story-card story-card-highlight">
              <h3>{data.mission?.title}</h3>
              <p>{data.mission?.description}</p>
              <ul>
                {missionPoints.map((point, index) => (
                  <li key={index}>
                    <CheckCircle size={18} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="story-media">
              <Image src="/setup-cost-result.webp" alt={locale === "fa" ? "تصویر چشم‌انداز" : "Vision visual"} width={520} height={520} />
            </div>
          </div>
        </SectionWrapper>

        <SectionWrapper id="gallery">
          <div className="section-header">
            <span className="section-kicker">{locale === "fa" ? "گالری" : "Gallery"}</span>
            <h2>{locale === "fa" ? "فضای بازی را از نزدیک ببینید" : "Explore the space and atmosphere"}</h2>
            <p>{locale === "fa" ? "تصاویر زیر جایگزین ایده‌آل برای نمایش تجهیزات، دکور و تجربه بازی هستند." : "Use these slots to showcase equipment, set design, and player experience."}</p>
          </div>
          <div className="gallery-grid">
            {galleryImages.map((image, index) => (
              <div className="gallery-card" key={index}>
                <Image src={image.src} alt={image.alt} width={460} height={360} />
              </div>
            ))}
          </div>
        </SectionWrapper>

        <SectionWrapper id="why-choose-us">
          <div className="section-header">
            <span className="section-kicker">{locale === "fa" ? "مزیت‌ها" : "Why Us"}</span>
            <h2>{data.whyChooseUs?.title}</h2>
            <p>{data.whyChooseUs?.subtitle}</p>
          </div>
          <div className="feature-grid">
            {featureList.map((feature, index) => {
              const Icon = iconMap[feature.icon]
              return (
                <div className="feature-card" key={index}>
                  <div className="feature-icon">
                    {Icon && <Icon size={28} />}
                  </div>
                  <div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </SectionWrapper>

        <SectionWrapper id="values">
          <div className="section-header">
            <span className="section-kicker">{locale === "fa" ? "ارزش‌ها" : "Values"}</span>
            <h2>{data.values?.title}</h2>
            <p>{data.values?.subtitle}</p>
          </div>
          <div className="values-grid">
            {valuesList.map((value, index) => {
              const Icon = iconMap[value.icon]
              return (
                <div className="value-card" key={index}>
                  <div className="value-icon">{Icon && <Icon size={26} />}</div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </div>
              )
            })}
          </div>
        </SectionWrapper>

        <SectionWrapper id="process">
          <div className="section-header">
            <span className="section-kicker">{locale === "fa" ? "فرآیند" : "Process"}</span>
            <h2>{data.process?.title}</h2>
            <p>{data.process?.subtitle}</p>
          </div>
          <div className="process-grid">
            {processSteps.map((step, index) => {
              const Icon = iconMap[step.icon]
              return (
                <div className="process-card" key={index}>
                  <div className="process-icon">{Icon && <Icon size={26} />}</div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              )
            })}
          </div>
        </SectionWrapper>

        <SectionWrapper id="timeline">
          <div className="section-header">
            <span className="section-kicker">{locale === "fa" ? "مسیر رشد" : "Timeline"}</span>
            <h2>{data.timeline?.title}</h2>
            <p>{data.timeline?.subtitle}</p>
          </div>
          <TimelineSectionContent locale={locale} />
        </SectionWrapper>

        <SectionWrapper id="team">
          <div className="section-header">
            <span className="section-kicker">{locale === "fa" ? "تیم" : "Team"}</span>
            <h2>{data.team?.title}</h2>
            <p>{data.team?.subtitle}</p>
          </div>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div className="team-card" key={index}>
                <div className="team-image">
                  <Image src={member.image || "/about/team-placeholder.png"} alt={member.name} width={320} height={320} />
                </div>
                <div className="team-content">
                  <h3>{member.name}</h3>
                  <span>{member.role}</span>
                  <p>{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionWrapper>

        <SectionWrapper id="cta">
          <div className="cta-card">
            <div className="cta-copy">
              <span className="section-kicker">{locale === "fa" ? "شروع همکاری" : "Start Now"}</span>
              <h2>{data.cta?.title}</h2>
              <p>{data.cta?.description}</p>
              <div className="cta-actions">
                <a href={`tel:${data.cta?.phone_button?.replace(/\D/g, "")}`} className="about-btn about-btn-primary">
                  <Phone size={18} />
                  {data.cta?.phone_button}
                </a>
                <a href="https://wa.me/989191771727" target="_blank" rel="noopener noreferrer" className="about-btn about-btn-ghost">
                  <Mail size={18} />
                  {data.cta?.consult_button}
                </a>
              </div>
              <div className="cta-features">
                {(data.ctaFeatures || []).map((feature, index) => (
                  <div className="cta-feature" key={index}>
                    <CheckCircle size={16} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="cta-media">
              <Image src="/price-list-deal.webp" alt={locale === "fa" ? "نماد همکاری" : "Collaboration"} width={420} height={420} />
            </div>
          </div>
        </SectionWrapper>
      </div>
    </div>
  )
}
