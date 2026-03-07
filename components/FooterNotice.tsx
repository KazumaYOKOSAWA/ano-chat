"use client"

export function FooterNotice() {
  return (
    <div className="mt-8 border-t border-border/60 bg-muted/40 py-4 text-center text-xs text-muted-foreground">
      <p>
        本サービスでは安全なコミュニティ運営のため投稿内容を保存しています。
        個人情報（本名・住所・電話番号など）の公開は推奨されていません。
      </p>

      <p className="mt-1">
        投稿された内容は公開される可能性があります。個人情報の取り扱いには十分ご注意ください。
      </p>
    </div>
  )
}