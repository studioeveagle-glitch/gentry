'use client';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-eveagle-bg-secondary py-16">
      <div className="container mx-auto px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="text-3xl font-black font-zentry text-eveagle-accent mb-4">
              EVE<b>A</b>GLE
            </div>
            <p className="max-w-sm text-eveagle-text-muted">
              Transforming visions into exceptional digital experiences. Your
              partner in creative innovation.
            </p>
          </div>

          <div>
            <h4 className="font-general text-sm uppercase text-eveagle-text mb-4">
              Services
            </h4>
            <ul className="space-y-2 text-eveagle-text-muted">
              <li><a href="#" className="hover:text-eveagle-accent transition-colors">Web Design</a></li>
              <li><a href="#" className="hover:text-eveagle-accent transition-colors">3D Animation</a></li>
              <li><a href="#" className="hover:text-eveagle-accent transition-colors">Branding</a></li>
              <li><a href="#" className="hover:text-eveagle-accent transition-colors">Motion Graphics</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-general text-sm uppercase text-eveagle-text mb-4">
              Company
            </h4>
            <ul className="space-y-2 text-eveagle-text-muted">
              <li><a href="#about" className="hover:text-eveagle-accent transition-colors">About</a></li>
              <li><a href="#portfolio" className="hover:text-eveagle-accent transition-colors">Portfolio</a></li>
              <li><a href="#contact" className="hover:text-eveagle-accent transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-eveagle-accent transition-colors">Careers</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-eveagle-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-eveagle-text-muted text-sm">
            © {currentYear} Eveagle Studio. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-eveagle-text-muted hover:text-eveagle-accent transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-eveagle-text-muted hover:text-eveagle-accent transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
