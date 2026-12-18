export interface Endereco {
  rua: string;
  cidade: string;
  uf: string;
  cep?: string;
}

export interface SiteData {
  nome: string;
  url: string;
  descricao: string;
  /** "CRP" usa ProfessionalService + Person; "CRM" usa Physician + MedicalClinic */
  conselho: "CRP" | "CRM";
  registro: string;
  telefone: string;
  whatsapp: string;
  endereco: Endereco;
  email?: string;
  instagram?: string;
  facebook?: string;
  gtmId?: string;
}

export function whatsappLink(numero: string, mensagem = "Olá, encontrei você pelo site") {
  return `https://wa.me/${numero.replace(/\D/g, "")}?text=${encodeURIComponent(mensagem)}`;
}

export function schemaPrincipal(site: SiteData) {
  const telephone = site.telefone && !site.telefone.startsWith("PREENCHER") ? site.telefone : undefined;
  const address = {
    "@type": "PostalAddress",
    streetAddress: site.endereco.rua,
    addressLocality: site.endereco.cidade,
    addressRegion: site.endereco.uf,
    postalCode: site.endereco.cep,
    addressCountry: "BR",
  };
  if (site.conselho === "CRP") {
    return [
      { "@context": "https://schema.org", "@type": "ProfessionalService", name: site.nome, url: site.url, telephone, address },
      { "@context": "https://schema.org", "@type": "Person", name: site.nome, url: site.url, identifier: site.registro },
    ];
  }
  return [
    { "@context": "https://schema.org", "@type": "Physician", name: site.nome, url: site.url, telephone, address, identifier: site.registro },
    { "@context": "https://schema.org", "@type": "MedicalClinic", name: site.nome, url: site.url, telephone, address },
  ];
}
