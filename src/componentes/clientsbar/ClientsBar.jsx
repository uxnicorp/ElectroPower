import './ClientsBar.css';
import logoAkapol from '../../assets/logoakapol.png';
import logoEdenor from '../../assets/logoedenor.png';
import logoEdesur from '../../assets/logoedesur.png';
import logoElena from '../../assets/logoelena.jpg';
import logoGrundfos from '../../assets/logoGrundfos.png';
import logoNovapaking from '../../assets/logonovapaking.png';
import logoPraga from '../../assets/logopraga.png';
import logoQuest from '../../assets/logoquest.png';
import logoSmata from '../../assets/logosmata.png';
import logoTerranova from '../../assets/logoterranova.png';
import logoWoodbridge from '../../assets/logowoodbridge.png';
import logoYpg from '../../assets/logoypg.png';

const clientLogos = [
  { src: logoAkapol, alt: 'Akapol' },
  { src: logoEdenor, alt: 'Edenor' },
  { src: logoEdesur, alt: 'Edesur' },
  { src: logoElena, alt: 'Elena Dardas Administraciones' },
  { src: logoGrundfos, alt: 'Grundfos', invert: true },
  { src: logoNovapaking, alt: 'Novapaking' },
  { src: logoPraga, alt: 'Praga' },
  { src: logoQuest, alt: 'Quest School' },
  { src: logoSmata, alt: 'SMATA' },
  { src: logoTerranova, alt: 'Terranova' },
  { src: logoWoodbridge, alt: 'Woodbridge' },
  { src: logoYpg, alt: 'YPG' },
];

const ClientsBar = () => {
  return (
    <section className="clients-bar">
      <p className="clients-bar-label">Empresas que confían en nosotros</p>
      <div className="clients-bar-track-wrapper">
        <div className="clients-bar-track">
          {clientLogos.map((logo, i) => (
            <div key={i} className="clients-bar-item">
              <img src={logo.src} alt={logo.alt} className={logo.invert ? 'logo-invert' : ''} />
            </div>
          ))}
          {clientLogos.map((logo, i) => (
            <div key={`dup-${i}`} className="clients-bar-item" aria-hidden="true">
              <img src={logo.src} alt="" className={logo.invert ? 'logo-invert' : ''} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsBar;
