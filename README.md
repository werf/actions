<p align="center">
  <img src="https://werf.io/assets/images/werf-logo.svg?sanitize=true" style="max-height:100%;" height="175">
</p>
___

> [!WARNING]
> **This repository is archived and no longer maintained.**

Install werf in GitHub Actions with [`werf/trdl/actions/setup-app`](https://github.com/werf/trdl/tree/main/actions) and the `werf` preset: it installs werf via [trdl](https://trdl.dev) and verifies its signature. Then run werf commands in regular steps:

```yaml
converge:
  name: Converge
  runs-on: ubuntu-latest
  steps:
    - name: Checkout code
      uses: actions/checkout@v4
      with:
        fetch-depth: 0

    - name: Install werf
      uses: werf/trdl/actions/setup-app@v0.14.2
      with:
        preset: werf
        group: "3"
        channel: stable

    - name: Run script
      run: |
        . $(werf ci-env github --as-file)
        werf converge
      env:
        WERF_KUBECONFIG_BASE64: ${{ secrets.KUBE_CONFIG_BASE64_DATA }}
        WERF_ENV: production
        GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

Ready-to-use workflows are available in the [werf configurator](https://werf.io/getting_started/?usage=ci&ci=githubActions).

## License

Apache License 2.0, see [LICENSE](LICENSE)
