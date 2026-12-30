import Container from '../components/Container'
import { ArrowUp, Heart } from 'lucide-react'
import { FaGithub, FaLinkedin, FaFacebook } from 'react-icons/fa'

export const Footer = () => {
  const scrollToSection = (e, targetId) => {
    e.preventDefault()
    const targetElement = document.getElementById(targetId)
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' })
      window.history.pushState(null, '', `#${targetId}`)
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navLinks = [
    { name: 'Home', targetId: 'home' },
    { name: 'About', targetId: 'about' },
    { name: 'Services', targetId: 'services' },
    { name: 'Skills', targetId: 'skills' },
    { name: 'Projects', targetId: 'projects' },
    { name: 'Contact', targetId: 'contact' },
  ]

  return (
    <footer className="relative border-t border-slate-200/80 bg-slate-50/80 py-12 transition-colors duration-300 dark:border-slate-800/80 dark:bg-slate-950">
      <Container className="sm:px-6 lg:px-8">
    
        {/* Bottom copyright notice */}
        <div className=" border-slate-200/60 text-center text-xs text-slate-500 dark:border-slate-800/60 dark:text-slate-500">
          <p className="flex items-center justify-center gap-1">
            <span>© {new Date().getFullYear()} Md Sohel Rana. Crafted with</span>
            <Heart className="h-3 w-3 fill-rose-500 text-rose-500 inline" />
            <span>using React JS & Tailwind CSS.</span>
          </p>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
