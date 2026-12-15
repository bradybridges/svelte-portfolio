<script lang="ts">
	import { roles } from '#lib/roles.js';
	import Heading from '../Heading.svelte';
	import Link from '../Link.svelte';
	import Section from '../Section.svelte';
</script>

<Section id="experience">
	<div class="flex flex-col gap-8">
		<Heading level={2} classes="text-cyan-600 dark:text-cyan-400"
			>Professional Experience</Heading
		>

		{#each roles as role (role.title)}
			<div
				class="rounded-xl border border-cyan-200 bg-white p-4 shadow-sm shadow-gray-200 dark:border-cyan-400/50 dark:bg-gray-900 dark:shadow-none"
			>
				<div class="role-card relative flex flex-col items-start justify-center gap-2 pl-8">
					<span class="absolute top-0 left-0 h-3 w-3 rounded-full bg-cyan-400"></span>
					<span class="absolute bottom-0 left-0 h-3 w-3 rounded-full bg-cyan-400"></span>

					<div class="lg:mg-8 mb-4 w-full">
						<div
							class="flex w-full flex-col items-start justify-between md:flex-row md:items-center"
						>
							<div class="text-xl font-bold text-cyan-600 dark:text-cyan-400">
								{role.title}
							</div>
							<div>
								<div class="mb-1 text-left font-semibold md:text-right">
									{#if role.companyUrl}
										<Link
											url={role.companyUrl}
											target="_blank"
											ariaLabel={`Visit ${role.company} website`}
											label={role.company}
										/>
									{:else}
										{role.company}
									{/if}
								</div>
								<div class="w-full text-left text-xs md:text-right">
									{role.start} - {role.end}
								</div>
							</div>
						</div>
					</div>

					{#if role.bullets}
						<ul class="list-disc pl-4">
							{#each role.bullets as bullet (bullet)}
								<li class="py-1">{bullet}</li>
							{/each}
						</ul>
					{/if}
				</div>
			</div>
		{/each}
	</div>
</Section>

<style>
	.role-card::before {
		content: '';
		width: 2px;
		height: 100%;
		background: var(--color-cyan-400);
		position: absolute;
		left: 5px;
	}
</style>
