import * as core from '@actions/core'
import * as tmp from 'tmp'
import * as fs from 'fs'
import * as semver from 'semver'
import {String} from 'typescript-string-operations'
import {Manager} from './manager'
import * as werf from './werf'

export async function PrepareEnvironAndRunWerfCommand(
  args: string[]
): Promise<void> {
  try {
    const kubeConfigBase64Data = core.getInput('kube-config-base64-data')
    if (kubeConfigBase64Data !== '') {
      SetupKubeConfig(kubeConfigBase64Data)
    }

    const m = new Manager()
    await m.Install()

    process.env.GITHUB_TOKEN =
      process.env.GITHUB_TOKEN || core.getInput('github-token')
    await m.PerformCIEnv()

    await m.Exec(args)
  } catch (error) {
    core.setFailed(error.message)
  }
}

export async function SetupKubeConfig(
  kubeConfigBase64Data: string
): Promise<void> {
  const tmpFile = tmp.fileSync({keep: true})
  const buf = Buffer.from(kubeConfigBase64Data, 'base64').toString('ascii')
  fs.writeFileSync(tmpFile.name, buf)

  process.env.KUBECONFIG = tmpFile.name
  core.exportVariable('KUBECONFIG', tmpFile.name)
}

export function ValidateWerfVersion(version: string): void {
  const ver = semver.coerce(version)
  if (ver && ver.major === werf.MAJOR) {
    return
  }

  throw new Error(
    String.Format(
      'werf version {0} is not supported: the version must be semver and within the MAJOR ({1})',
      version.trim(),
      werf.GROUP
    )
  )
}
