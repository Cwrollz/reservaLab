import Form from "next/form";
import Link from "next/link";
import { notFound } from "next/navigation";
import BotaoExcluir from "@/components/BotaoExcluir";
import { buscarLaboratorio, listarReservas } from "@/lib/api";
import { formatarData, formatarHora } from "@/lib/formatos";

// calcula e formata as datas da semana
function formatarDataLocal(data = new Date()) {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");

  return `${ano}-${mes}-${dia}`;
}

function inicioSemana(dataString) {
  const [ano, mes, dia] = dataString.split("-").map(Number);
  const data = new Date(ano, mes - 1, dia);

  const diferenca = (data.getDay() + 6) % 7;
  data.setDate(data.getDate() - diferenca);

  return formatarDataLocal(data);
}

function adicionarDias(dataString, quantidade) {
  const [ano, mes, dia] = dataString.split("-").map(Number);
  const data = new Date(ano, mes - 1, dia);

  data.setDate(data.getDate() + quantidade);

  return formatarDataLocal(data);
}

 
export default async function AgendaLaboratorio({ params, searchParams }) {
  const { id } = await params;
  const { data } = await searchParams;
 
  // As duas requisições começam juntas (em paralelo)
  const [laboratorio, reservas] = await Promise.all([
    buscarLaboratorio(id),
    listarReservas({ laboratorio: id }),
  ]);
 
  if (!laboratorio) notFound();
  // Define a semana que será exibida na agenda
  const dataReferencia = data || formatarDataLocal();
  const primeiroDiaSemana = inicioSemana(dataReferencia);

  const diasSemana = Array.from({ length: 7 }, (_, i) =>
    adicionarDias(primeiroDiaSemana, i)
  );

  // Mantém somente as reservas pertencentes à semana
  const reservasDaSemana = reservas.filter((reserva) =>
    diasSemana.includes(reserva.data)
  );
 
  // Agrupa as reservas por data: { "2026-12-10": [...], "2026-12-11": [...] }
  const porData = {};
  for (const reserva of reservasDaSemana) {
    porData[reserva.data] ??= [];
    porData[reserva.data].push(reserva);
  }
  // Gera os horários da agenda das 7h30 às 22h
  const horarios = Array.from({ length: 30 }, (_, i) => {
    const minutos = 7 * 60 + 30 + i * 30;
    const hora = Math.floor(minutos / 60);
    const minuto = minutos % 60;

    return `${String(hora).padStart(2, "0")}:${String(minuto).padStart(2, "0")}`;
  });

  // Define os nomes dos dias da semana
  const nomesDias = [
    "Segunda",
    "Terça",
    "Quarta",
    "Quinta",
    "Sexta",
    "Sábado",
    "Domingo",
  ];
 
  return (
    <section>
      <Link href="/" className="text-sm text-blue-700 hover:underline">
        ← Laboratórios
      </Link>
 
      <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-blue-900">{laboratorio.nome}</h1>
          <p className="text-slate-600">
            Bloco {laboratorio.bloco} · {laboratorio.capacidade} lugares
          </p>
        </div>
        <Link
          href={`/reservas/nova?laboratorio=${laboratorio.id}`}
          className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
        >
          + Nova reserva
        </Link>
      </div>
 
      {/* Formulário GET: o filtro vira ?data=... na URL */}
      <Form
        action={`/laboratorios/${laboratorio.id}`}
        className="mt-6 flex flex-wrap items-center gap-2"
      >
        <input
          type="date"
          name="data"
          defaultValue={data}
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:[color-scheme:dark]"
        />
        <button className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-800 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700">
          Filtrar
        </button>
        {data && (
          <Link
            href={`/laboratorios/${laboratorio.id}`}
            className="text-sm text-slate-600 hover:underline"
          >
            Limpar filtro
          </Link>
        )}
      </Form>
 
      <div className="mt-6 overflow-x-auto">
        <div className="min-w-[900px]">
          {/* Cabeçalho dos dias da semana */}
          <div className="grid grid-cols-[5rem_repeat(7,minmax(0,1fr))]">
            <div></div>

            {diasSemana.map((dia, i) => (
              <div key={dia} className="mx-1 rounded-lg border border-blue-100 bg-blue-50 p-3 text-center shadow-sm dark:border-slate-700 dark:bg-slate-800">
                <p className="font-bold text-blue-900 dark:text-blue-200">
                  {nomesDias[i]}
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {formatarData(dia)}
                </p>
              </div>
            ))}
          </div>

          {/* Linhas dos horários */}
          <div className="grid auto-rows-[minmax(5rem,auto)] grid-cols-[5rem_repeat(7,minmax(0,1fr))] rounded-lg bg-slate-50 dark:bg-slate-900">
            {horarios.map((horario) => (
              <div key={horario} className="contents">
                <div className="border-b border-l border-slate-200/80 bg-transparent p-1 transition-colors hover:bg-blue-50/50 dark:border-slate-700 dark:hover:bg-slate-800">
                  {horario}
                </div>

                {diasSemana.map((dia) => {
                  const reserva = (porData[dia] ?? []).find(
                    (item) => formatarHora(item.hora_inicio) === horario
                  );

                  return (
                    <div
                      key={`${dia}-${horario}`}
                      className="border-b border-l border-slate-200/80 bg-transparent p-1 transition-colors hover:bg-blue-50/50 dark:border-slate-700 dark:hover:bg-slate-800"
                    >
                      {reserva && (
                        <div className="rounded-md bg-blue-100 p-1 text-xs text-blue-900 dark:bg-blue-900 dark:text-blue-100">
                          <p className="font-semibold">{reserva.finalidade}</p>
                          <p>{reserva.responsavel}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

