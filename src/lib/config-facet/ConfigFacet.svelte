<script lang="ts">
  import { useColormarkLedger } from '𝕮⁂𝕮/colormarks/useColormarkLedger.svelte';
  import ColorstackPanel from '𝕮⁂𝕮/config-facet/ColorstackPanel.svelte';
  import FullscreenWidget from '𝕮⁂𝕮/config-facet/FullscreenWidget.svelte';
  import Toggle from '𝕮⁂𝕮/config-facet/Toggle.svelte';
  import UiModeWidget from '𝕮⁂𝕮/config-facet/UiModeWidget.svelte';
  import { tw } from '𝕮⁂𝕮/utils';
  import StampLog from '𝕮⁂𝕮/utils/StampLog.svelte';

  const ledger = useColormarkLedger();
  const hasReadout = $derived(typeof ledger.getState('readout') === 'boolean');
  const readout = $derived(ledger.produceBit('readout'));
  const toggleReadout = (): void => void ledger.toggle('readout');

  const BORDER_COLOR = tw('border-gray-400');
  const CFG_ROW = tw('flex w-full justify-between items-center gap-4');
  const CFG_LABEL = tw('text-sm text-gray-600');
</script>

<div class="border-b {BORDER_COLOR} px-4 py-3 w-full space-y-3">
  <div class="{CFG_ROW} mb-0!">
    <span class={CFG_LABEL}>Fullscreen</span>
    <FullscreenWidget />
  </div>

  <div class={CFG_ROW}>
    <div class="flex flex-col self-stretch">
      <span class="{CFG_LABEL} mt-1.5">Layout</span>
      <div class="flex-1"></div>
    </div>
    <UiModeWidget />
  </div>

  {#if hasReadout}
    <div
      class="{CFG_ROW} cursor-pointer"
      role="button"
      tabindex="0"
      onclick={toggleReadout}
      onkeydown={e => ['Enter', ' '].includes(e.key) && toggleReadout()}
    >
      <span class={CFG_LABEL}>Show readout</span>
      <Toggle on={readout} aria-label="Toggle readout" />
    </div>
  {/if}
</div>

<ColorstackPanel />

<div class="border-t {BORDER_COLOR} pt-1.5 flex-1 overflow-y-auto">
  <StampLog />
</div>
