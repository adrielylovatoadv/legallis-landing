import Link from "next/link";

export const metadata = { title: "Política de Privacidade — Legarium" };

export default function PrivacidadePage() {
  return (
    <div className="min-h-screen py-16 px-6" style={{ background: "var(--bg, #0f0f0f)", color: "var(--text, #f0f0f0)" }}>
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-sm mb-8 inline-flex items-center gap-1.5" style={{ color: "var(--gold, #C9A84C)" }}>
          ← Voltar
        </Link>
        <h1 className="text-3xl font-semibold mb-2 mt-4" style={{ fontFamily: "serif" }}>Política de Privacidade</h1>
        <p className="text-sm mb-10" style={{ color: "var(--text3, #888)" }}>Última atualização: junho de 2025</p>

        <div className="space-y-8 text-sm leading-7" style={{ color: "var(--text2, #ccc)" }}>
          <section>
            <h2 className="font-semibold text-base mb-2" style={{ color: "var(--text, #f0f0f0)" }}>1. Dados Coletados</h2>
            <p>Coletamos: nome, e-mail, telefone e dados do escritório para criação da conta. Dados de processos, clientes e financeiro inseridos pelo próprio usuário.</p>
          </section>

          <section>
            <h2 className="font-semibold text-base mb-2" style={{ color: "var(--text, #f0f0f0)" }}>2. Uso dos Dados</h2>
            <p>Seus dados são utilizados exclusivamente para prestação do serviço Legarium: autenticação, armazenamento de informações jurídicas e comunicação sobre a conta (confirmações, renovações, alertas).</p>
          </section>

          <section>
            <h2 className="font-semibold text-base mb-2" style={{ color: "var(--text, #f0f0f0)" }}>3. Dados de Clientes</h2>
            <p>Informações sobre os clientes do seu escritório (incluindo CPF, contatos, dados bancários e credenciais de acesso a sistemas governamentais) são armazenadas no banco de dados do sistema e ficam visíveis apenas para usuários do próprio escritório, conforme o perfil de cada um. As senhas de acesso a sistemas governamentais são exibidas apenas para os perfis financeiros (administrador, sócio e advogado).</p>
          </section>

          <section>
            <h2 className="font-semibold text-base mb-2" style={{ color: "var(--text, #f0f0f0)" }}>4. Compartilhamento</h2>
            <p>Não vendemos nem compartilhamos seus dados com terceiros. O processamento de pagamentos é realizado pelo Stripe, sujeito à própria política de privacidade da empresa.</p>
          </section>

          <section>
            <h2 className="font-semibold text-base mb-2" style={{ color: "var(--text, #f0f0f0)" }}>5. Segurança</h2>
            <p>Utilizamos HTTPS em todas as comunicações, controle de acesso por usuário e perfil e banco de dados com acesso restrito. Os dados dos clientes, incluindo senhas de sistemas governamentais e dados bancários, não são criptografados individualmente no banco de dados.</p>
          </section>

          <section>
            <h2 className="font-semibold text-base mb-2" style={{ color: "var(--text, #f0f0f0)" }}>6. Seus Direitos (LGPD)</h2>
            <p>Conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018), você tem direito a: acessar seus dados, corrigir informações incorretas, solicitar a exclusão da conta e dos dados. Envie solicitações para <a href="mailto:privacidadelegarium@outlook.com.br" style={{ color: "var(--gold, #C9A84C)" }}>privacidadelegarium@outlook.com.br</a>.</p>
          </section>

          <section>
            <h2 className="font-semibold text-base mb-2" style={{ color: "var(--text, #f0f0f0)" }}>7. Retenção de Dados</h2>
            <p>Após o cancelamento da assinatura, os dados do escritório ficam disponíveis para exportação por 30 dias. Ao fim desse prazo, os dados do escritório são excluídos permanentemente. Cópias de segurança (backups) são mantidas por até 14 dias e depois removidas.</p>
          </section>

          <section>
            <h2 className="font-semibold text-base mb-2" style={{ color: "var(--text, #f0f0f0)" }}>8. Contato</h2>
            <p>Para questões de privacidade: <a href="mailto:privacidadelegarium@outlook.com.br" style={{ color: "var(--gold, #C9A84C)" }}>privacidadelegarium@outlook.com.br</a></p>
          </section>
        </div>
      </div>
    </div>
  );
}
