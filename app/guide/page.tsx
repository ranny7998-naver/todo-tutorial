import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeftIcon } from "lucide-react"

export const metadata: Metadata = {
  title: "사용법 안내 | todo",
  description: "Todo 앱의 기능과 사용 방법을 안내합니다.",
}

const STEPS: { title: string; description: string }[] = [
  {
    title: "할 일 추가",
    description:
      "상단 입력창에 내용을 쓰고 Enter를 누르면 목록에 추가됩니다. 빈 내용은 추가되지 않습니다.",
  },
  {
    title: "완료 표시",
    description:
      "항목 왼쪽 체크박스를 누르면 완료 처리되어 취소선이 그어집니다. 다시 누르면 진행중으로 돌아갑니다.",
  },
  {
    title: "내용 수정",
    description:
      "항목 글자를 더블클릭하면 수정할 수 있습니다. Enter로 저장하고, Esc로 취소합니다.",
  },
  {
    title: "삭제",
    description: "항목 오른쪽 휴지통 버튼을 누르면 해당 할 일이 삭제됩니다.",
  },
  {
    title: "필터로 모아 보기",
    description:
      "전체 · 진행중 · 완료 탭으로 원하는 상태의 할 일만 골라 볼 수 있습니다.",
  },
  {
    title: "완료한 일 한꺼번에 지우기",
    description:
      "완료된 항목이 있으면 목록 아래에 '완료한 일 지우기' 버튼이 나타납니다.",
  },
  {
    title: "저장",
    description:
      "할 일은 이 브라우저에 자동 저장되어 새로고침해도 유지됩니다. 다른 브라우저나 기기와는 공유되지 않습니다.",
  },
]

export default function GuidePage() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col gap-6 p-6 pt-16">
      <div className="flex flex-col gap-2">
        <Link
          href="/"
          className="inline-flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeftIcon className="size-4" />
          할 일로 돌아가기
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">사용법 안내</h1>
        <p className="text-sm text-muted-foreground">
          Todo 앱의 기능을 한눈에 살펴보세요.
        </p>
      </div>
      <ol className="flex flex-col gap-4">
        {STEPS.map(({ title, description }, index) => (
          <li key={title} className="flex gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
              {index + 1}
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="text-sm font-semibold">{title}</h2>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
          </li>
        ))}
      </ol>
    </main>
  )
}
