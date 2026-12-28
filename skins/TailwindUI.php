<?php namespace Mercator\BackendSkin\Skins;

use Backend\Skins\Standard as BackendSkin;

/**
 * TailwindUI custom backend skin
 */
class TailwindUI extends BackendSkin
{
    /**
     * {@inheritDoc}
     */
    public function getLayoutPaths()
    {
        return [
            plugins_path('/mercator/backendskin/skins/tailwindui/layouts'),
            $this->skinPath . '/layouts'
        ];
    }
}