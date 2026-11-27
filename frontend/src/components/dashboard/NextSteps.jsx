import { Lightbulb, CheckCircle2, ArrowRight } from 'lucide-react'

export default function NextSteps({ step }) {
  return (
    <div className="bg-brand-100 rounded-2xl p-5 flex items-center justify-between gap-4 h-full">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Lightbulb size={20} className="text-yellow-500" />
          <h3 className="font-semibold">Next Steps</h3>
        </div>
        <div className="flex items-start gap-2">
          <CheckCircle2 size={20} className="text-brand-600 mt-0.5" />
          <div>
            <p className="font-semibold">{step.title}</p>
            <p className="text-sm text-gray-600">{step.description}</p>
          </div>
        </div>
      </div>
      <button className="bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 whitespace-nowrap transition">
        View Details <ArrowRight size={16} />
      </button>
    </div>
  )
}