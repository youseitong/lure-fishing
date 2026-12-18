/**
 * 联盟推广公开配置（会出现在跳转 URL 里，不是服务端密钥）。
 * 在京东联盟 / 淘宝联盟拿到推广位后填入，再重新发布即可计佣。
 * 留空时仍会跳转电商搜索页，方便验流程，但不产生佣金。
 */
export const affiliateConfig = {
  /** 京东联盟推广位 / 子联盟 ID（按你后台实际参数名填写） */
  jdUnionId: '',
  /** 淘宝联盟 PID，形如 mm_xxx_xxx_xxx */
  tbPid: '',
  /** 默认优先平台：jd | tb */
  preferredPlatform: 'jd'
}

export function isAffiliateConfigured() {
  return Boolean(affiliateConfig.jdUnionId || affiliateConfig.tbPid)
}
