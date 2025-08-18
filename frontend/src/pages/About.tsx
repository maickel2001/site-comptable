import { GlassCard, SectionTitle } from '@/components/Ui'

export default function About() {
  return (
    <div>
      <SectionTitle title="About" subtitle="Accountant & Developer" />
      <div className="grid md:grid-cols-2 gap-6">
        <GlassCard className="p-6">
          <div className="text-lg font-semibold">Professional Journey</div>
          <p className="text-silver mt-2">Blending accounting expertise with modern software development to deliver clarity and efficiency.</p>
        </GlassCard>
        <GlassCard className="p-6">
          <div className="text-lg font-semibold">Certifications & Values</div>
          <p className="text-silver mt-2">ACCA/CPA, reliability, precision, and transparent communication.</p>
        </GlassCard>
      </div>
    </div>
  )
}

